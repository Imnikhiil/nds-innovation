// Live site smoke test. Chalane ka tareeka (Node 18+, koi package nahi chahiye):
//   node scripts/smoke-test.mjs https://yourdomain.com
// Deploy ke baad chalao: pages, SEO tags, sitemap, icons, share images, security headers, redirects check hote hain.

const base = (process.argv[2] || "").replace(/\/+$/, "");
if (!/^https?:\/\/[^/]+$/.test(base)) {
  console.log("Usage: node scripts/smoke-test.mjs https://yourdomain.com");
  process.exit(1);
}

let fail = 0;
let warn = 0;
const ok = (m) => console.log(`  \x1b[32mOK\x1b[0m    ${m}`);
const bad = (m) => (fail++, console.log(`  \x1b[31mFAIL\x1b[0m  ${m}`));
const wrn = (m) => (warn++, console.log(`  \x1b[33mWARN\x1b[0m  ${m}`));
const check = (cond, pass, failMsg) => (cond ? ok(pass) : bad(failMsg));
const section = (t) => console.log(`\n== ${t} ==`);

async function get(path, init = {}) {
  try {
    const r = await fetch(path.startsWith("http") ? path : base + path, { redirect: "manual", ...init });
    const body = init.method === "HEAD" ? "" : await r.text();
    return { r, body, status: r.status };
  } catch (e) {
    return { r: null, body: "", status: 0, err: e.message };
  }
}

function metaContent(html, key) {
  for (const m of html.matchAll(/<meta\s[^>]*>/gi)) {
    const tag = m[0];
    const k = tag.match(/\b(?:name|property)=["']([^"']+)["']/i);
    if (k && k[1] === key) return (tag.match(/\bcontent=["']([^"']*)["']/i) || [])[1] ?? null;
  }
  return null;
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const PAGES = ["/", "/about", "/services", "/pricing", "/portfolio", "/case-studies", "/blog", "/contact", "/privacy", "/terms"];

section("Pages (200 + title + localhost nahi)");
let homeHtml = "";
let homeHeaders = null;
for (const p of PAGES) {
  const { r, body, status, err } = await get(p);
  if (!r) { bad(`${p} — request fail: ${err}`); continue; }
  const title = (body.match(/<title>([^<]*)<\/title>/i) || [])[1];
  const problems = [];
  if (status !== 200) problems.push(`status ${status}`);
  if (!title) problems.push("title nahi");
  if (/localhost:\d+/.test(body) && !base.includes("localhost")) problems.push("localhost link mila (NEXT_PUBLIC_SITE_URL galat/missing?)");
  if (problems.length) bad(`${p} — ${problems.join(", ")}`);
  else ok(`${p} — "${title}"`);
  if (p === "/") { homeHtml = body; homeHeaders = r.headers; }
}

section("Home: SEO tags");
const canonical = (homeHtml.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) || [])[1];
check(canonical && canonical.startsWith(base), `canonical = ${canonical}`, `canonical galat/missing (${canonical}) — NEXT_PUBLIC_SITE_URL check karo, phir redeploy`);
const ogImg = metaContent(homeHtml, "og:image");
check(ogImg && ogImg.startsWith(base), `og:image = ${ogImg}`, `og:image missing ya galat domain (${ogImg})`);
check(!!metaContent(homeHtml, "description"), "meta description hai", "meta description nahi");
check(!!metaContent(homeHtml, "theme-color"), "theme-color hai", "theme-color nahi");
check(/application\/ld\+json/.test(homeHtml) && /ProfessionalService/.test(homeHtml), "JSON-LD (ProfessionalService) hai", "JSON-LD nahi mila");
check(/rel=["'](?:shortcut )?icon["']/i.test(homeHtml), "favicon link hai", "favicon link nahi");
check(/rel=["']manifest["']/i.test(homeHtml), "manifest link hai", "manifest link nahi");

section("robots / sitemap / manifest / rss");
const robots = await get("/robots.txt");
check(robots.status === 200 && /Disallow:\s*\/admin/i.test(robots.body), "robots.txt: /admin disallow", `robots.txt galat (status ${robots.status})`);
check(new RegExp(`Sitemap:\\s*${esc(base)}/sitemap\\.xml`, "i").test(robots.body), "robots.txt: sitemap link sahi domain ka", "robots.txt ka Sitemap link galat domain par");
const sm = await get("/sitemap.xml");
const locs = [...sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
check(sm.status === 200 && locs.length >= 15, `sitemap.xml: ${locs.length} URLs`, `sitemap.xml problem (status ${sm.status}, ${locs.length} urls)`);
const wrongLocs = locs.filter((l) => !l.startsWith(base));
check(wrongLocs.length === 0, "sitemap ke saare URLs sahi domain par", `sitemap mein galat domain: ${wrongLocs.slice(0, 2).join(", ")}`);
const man = await get("/manifest.webmanifest");
let manJson = null;
try { manJson = JSON.parse(man.body); } catch {}
check(man.status === 200 && manJson?.icons?.length >= 2, "manifest.webmanifest + icons", `manifest problem (status ${man.status})`);
for (const ic of manJson?.icons ?? []) {
  const x = await get(ic.src, { method: "HEAD" });
  check(x.status === 200, `manifest icon ${ic.src}`, `manifest icon ${ic.src} nahi mila (${x.status})`);
}
const rss = await get("/rss.xml");
check(rss.status === 200 && /<rss|<feed/.test(rss.body), "rss.xml", `rss.xml problem (${rss.status})`);

section("Share images (WhatsApp/LinkedIn preview)");
const og = await get("/opengraph-image", { method: "HEAD" });
check(og.status === 200 && /image\/png/.test(og.r?.headers.get("content-type") || ""), "/opengraph-image (png)", `/opengraph-image problem (${og.status})`);
const firstPost = locs.find((l) => /\/blog\/[^/]+$/.test(l));
if (firstPost) {
  const u = new URL(firstPost).pathname + "/opengraph-image";
  const x = await get(u, { method: "HEAD" });
  check(x.status === 200 && /image\/png/.test(x.r?.headers.get("content-type") || ""), `${u} (png)`, `${u} problem (${x.status})`);
} else wrn("sitemap mein blog post nahi mila, post OG image skip");
for (const f of ["/favicon.ico", "/apple-icon.png", "/icon.png"]) {
  const x = await get(f, { method: "HEAD" });
  check(x.status === 200, `${f}`, `${f} nahi mila (${x.status})`);
}

section("Security headers (home)");
if (homeHeaders) {
  const h = (k) => homeHeaders.get(k);
  check(h("x-content-type-options") === "nosniff", "X-Content-Type-Options", "X-Content-Type-Options missing");
  check(/deny/i.test(h("x-frame-options") || ""), "X-Frame-Options", "X-Frame-Options missing");
  check(!!h("referrer-policy"), "Referrer-Policy", "Referrer-Policy missing");
  check(!!h("permissions-policy"), "Permissions-Policy", "Permissions-Policy missing");
  if (base.startsWith("https")) check(!!h("strict-transport-security"), "Strict-Transport-Security", "HSTS missing");
  check(!h("x-powered-by"), "X-Powered-By hidden", "X-Powered-By header abhi bhi dikh raha hai");
}

section("Routing");
const nf = await get("/is-page-ka-exist-nahi-karta-xyz");
check(nf.status === 404, "unknown URL -> 404", `unknown URL ne ${nf.status} diya (404 hona chahiye)`);
const admin = await get("/admin");
check([200, 302, 307, 308].includes(admin.status), `/admin -> ${admin.status}`, `/admin ne ${admin.status} diya`);
const adminRobots = metaContent((await get("/admin/login")).body, "robots") || "";
check(/noindex/.test(adminRobots), "/admin/login noindex", "/admin/login noindex nahi hai");

section("Redirects (www / http)");
const host = new URL(base).host;
if (/localhost|127\.0\.0\.1/.test(host)) {
  wrn("local server hai — redirect checks skip");
} else {
  const other = host.startsWith("www.") ? host.slice(4) : "www." + host;
  const w = await get(`${new URL(base).protocol}//${other}/`);
  if (w.status === 0) wrn(`${other} resolve nahi hua — DNS mein www record / redirect add karo (optional)`);
  else if ([301, 307, 308].includes(w.status) && (w.r.headers.get("location") || "").includes(host)) ok(`${other} -> ${host} redirect`);
  else wrn(`${other} ka status ${w.status}, ${host} par redirect nahi dikh raha`);
  if (base.startsWith("https")) {
    const ht = await get(`http://${host}/`);
    if (ht.status === 0) wrn("http:// check nahi ho paya");
    else check([301, 307, 308].includes(ht.status), "http -> https redirect", `http:// ne ${ht.status} diya (redirect hona chahiye)`);
  }
}

console.log(`\n${fail === 0 ? "\x1b[32mSab zaroori checks pass.\x1b[0m" : `\x1b[31m${fail} check(s) FAIL.\x1b[0m`}  Warnings: ${warn}`);
process.exit(fail === 0 ? 0 : 2);