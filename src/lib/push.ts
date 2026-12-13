// Named imports use karo: default import Next/Turbopack mein fail hota hai (web-push ka default export nahi hai).
import { sendNotification, setVapidDetails } from "web-push";
import { SITE } from "@/lib/site";
import { getAdminClient } from "@/lib/supabase/admin";

// Admin ke phone/laptop par Web Push bhejne ka server-side helper.
// Env: NEXT_PUBLIC_VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, (optional) VAPID_SUBJECT = mailto:you@example.com
// Keys na hon to ye sab chupchaap kuch nahi karta (site normal chalti hai).

export type PushPayload = { title: string; body: string; url?: string; tag?: string };
export type PushResult = { sent: number; failed: number; removed: number; configured: boolean };

let configured = false;
function configure(): boolean {
  if (configured) return true;
  const pub = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const priv = process.env.VAPID_PRIVATE_KEY;
  if (!pub || !priv) return false;
  setVapidDetails(process.env.VAPID_SUBJECT || `mailto:${SITE.email}`, pub, priv);
  configured = true;
  return true;
}

const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

export async function sendPushToAdmin(payload: PushPayload): Promise<PushResult> {
  const result: PushResult = { sent: 0, failed: 0, removed: 0, configured: false };
  if (!configure()) return result;
  result.configured = true;

  const db = getAdminClient();
  if (!db) return result;

  const { data, error } = await db.from("push_subscriptions").select("id, endpoint, p256dh, auth");
  if (error || !data?.length) return result;

  // Sirf /admin ke andar ke links (service worker bhi yehi check karta hai)
  const url = payload.url?.startsWith("/admin") ? payload.url : "/admin";
  const body = JSON.stringify({
    title: clip(payload.title, 80),
    body: clip(payload.body, 180),
    url,
    tag: payload.tag,
  });

  const dead: string[] = [];
  await Promise.all(
    data.map(async (s) => {
      try {
        await sendNotification(
          { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
          body,
          { TTL: 60 * 60 * 24, urgency: "high" },
        );
        result.sent += 1;
      } catch (e) {
        const status = (e as { statusCode?: number }).statusCode;
        if (status === 404 || status === 410) dead.push(s.id); // device ne subscription hata di
        else console.error("push send failed", status ?? "unknown");
        result.failed += 1;
      }
    }),
  );

  if (dead.length) {
    await db.from("push_subscriptions").delete().in("id", dead);
    result.removed = dead.length;
  }
  return result;
}

export function notifyNewLead(lead: { name: string; service: string | null; source: string }) {
  const what = lead.service || (lead.source === "calculator" ? "Price calculator quote" : "New enquiry");
  return sendPushToAdmin({ title: "New lead", body: `${lead.name} · ${what}`, url: "/admin" });
}

export function notifyNewReview(r: { name: string; rating: number }) {
  return sendPushToAdmin({
    title: "New review to approve",
    body: `${r.name} gave ${r.rating}★ — tap to review`,
    url: "/admin/testimonials",
  });
}