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
        subject: `New lead: ${lead.name} — ${lead.service ?? lead.source}`,
        html,
      }),
    });
  } catch (e) {
    console.error("Resend email failed", e);
  }
}