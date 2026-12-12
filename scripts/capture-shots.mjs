// Live projects ke screenshots (phone + laptop) bana kar public/images/shots/ mein rakhta hai.
//
// Chalane ka tareeka (Windows PowerShell, project folder mein):
//   npm i --no-save puppeteer-core
//   node scripts/capture-shots.mjs                 -> sab projects
//   node scripts/capture-shots.mjs apex-insights   -> sirf ek project
//
// Chrome ya Edge laptop mein install hona chahiye. Alag jagah ho to: $env:CHROME_PATH="C:\path\chrome.exe"
// Render wali free sites so jaati hain — pehli load mein ~1 minute lag sakta hai, script wait karti hai.
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const TARGETS = {
  "dseu-portal": "https://dseu-rajokri-campus-portal.onrender.com",
  "rc-innovation-club": "https://rc-innovation-club.onrender.com/",
  "apex-insights": "https://myapexinsights.com/",
  "op-kids-institute": "https://www.opkidsschool.in/",
};

const CANDIDATES = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const exe = CANDIDATES.find((p) => fs.existsSync(p));
if (!exe) {
  console.error("Chrome/Edge nahi mila. CHROME_PATH set karo.");
  process.exit(1);
}

const only = process.argv.slice(2);
const slugs = only.length ? only : Object.keys(TARGETS);
const outDir = path.join(process.cwd(), "public", "images", "shots");
fs.mkdirSync(outDir, { recursive: true });

const VIEWS = {
  mobile: {
    viewport: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  },
  desktop: { viewport: { width: 1280, height: 800, deviceScaleFactor: 1 }, ua: null },
};

const browser = await puppeteer.launch({ executablePath: exe, headless: true });
try {
  for (const slug of slugs) {
    const url = TARGETS[slug];
    if (!url) {
      console.log(`skip: ${slug} (unknown slug)`);
      continue;
    }
    for (const [kind, v] of Object.entries(VIEWS)) {
      const page = await browser.newPage();
      await page.setViewport(v.viewport);
      if (v.ua) await page.setUserAgent(v.ua);
      try {
        await page.goto(url, { waitUntil: "networkidle2", timeout: 120000 });
        await new Promise((r) => setTimeout(r, 3000));
        const file = path.join(outDir, `${slug}-${kind}.webp`);
        await page.screenshot({ path: file, type: "webp", quality: 82 });
        console.log(`ok   ${slug}-${kind}.webp`);
      } catch (e) {
        console.log(`FAIL ${slug}-${kind}: ${e.message}`);
      } finally {
        await page.close();
      }
    }
  }
} finally {
  await browser.close();
}