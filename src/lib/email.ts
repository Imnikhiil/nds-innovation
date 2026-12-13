import { SITE } from "@/lib/site";

// Subject mein newline na ho (header injection se bachao)
const oneLine = (t: string) => t.replace(/[\r\n]+/g, " ").slice(0, 200);

// Resend REST API (SDK ki zaroorat nahi). Email fail ho to lead phir bhi DB mein save rehti hai.
type LeadEmail = {
  name: string;
  email: string | null;
  phone: string | null;
  service: string | null;
  budget: string | null;
  message: string | null;
  source: string;
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function sendLeadEmail(lead: LeadEmail): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEADS_TO_EMAIL;
  if (!key || !to) return;

  const from = process.env.RESEND_FROM || "NDS Innovation <onboarding@resend.dev>";
  const rows: [string, string | null][] = [
    ["Source", lead.source],
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Service", lead.service],
    ["Budget", lead.budget],
  ];

  const html = `<div style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.6">
<h2 style="margin:0 0 12px">New lead — ${esc(lead.name)}</h2>
<table cellpadding="4">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v!)}</td></tr>`)
    .join("")}</table>
<p style="white-space:pre-wrap;margin-top:12px">${esc(lead.message ?? "")}</p>
</div>`;

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: lead.email ?? undefined,
        subject: oneLine(`New lead: ${lead.name} — ${lead.service ?? lead.source}`),
        html,
      }),
    });
  } catch (e) {
    console.error("Resend email failed", e);
  }
}

type FeedbackEmail = {
  name: string;
  role: string;
  project: string;
  email: string;
  quote: string;
  rating: number;
};

// Naya feedback aane par alert. Review "pending" hota hai — approve aap admin panel se karoge.
export async function sendFeedbackEmail(f: FeedbackEmail): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEADS_TO_EMAIL;
  if (!key || !to) return;

  const from = process.env.RESEND_FROM || "NDS Innovation <onboarding@resend.dev>";
  const stars = "★".repeat(f.rating) + "☆".repeat(5 - f.rating);
  const rows: [string, string][] = [
    ["Name", f.name],
    ["Role", f.role],
    ["Project", f.project],
    ["Email", f.email],
  ];

  const html = `<div style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.6">
<h2 style="margin:0 0 4px">New feedback — ${esc(f.name)}</h2>
<div style="font-size:20px;color:#f59e0b">${stars}</div>
<table cellpadding="4">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`)
    .join("")}</table>
<p style="white-space:pre-wrap;margin-top:12px">${esc(f.quote)}</p>
<p><a href="${SITE.url}/admin/testimonials">Review &amp; approve in admin →</a></p>
<p style="color:#888;font-size:12px">This review isn't visible on the site yet — it appears only after you approve it.</p>
</div>`;

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: f.email || undefined,
        subject: oneLine(`New feedback (${f.rating}★): ${f.name}`),
        html,
      }),
    });
  } catch (e) {
    console.error("Resend feedback email failed", e);
  }
}

// Admin login par baar-baar galat attempts hone par alert.
export async function sendSecurityAlert(attempts: number): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEADS_TO_EMAIL;
  if (!key || !to) return;

  const from = process.env.RESEND_FROM || "NDS Innovation <onboarding@resend.dev>";
  const when = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
  const html = `<div style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.6">
<h2 style="margin:0 0 8px">Security alert: repeated failed admin logins</h2>
<p>${attempts} failed login attempts on <b>${SITE.url}/admin/login</b> from one source (${when} IST). That source is now locked out for 15 minutes.</p>
<p>If this was not you, nothing more is needed right now, but make sure your admin password is long and unique.</p>
</div>`;

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject: "Security alert: failed admin logins", html }),
    });
  } catch (e) {
    console.error("Resend security alert failed", e);
  }
}