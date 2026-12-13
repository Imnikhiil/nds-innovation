"use server";

import { headers } from "next/headers";
import { requireOwner } from "@/lib/admin-auth";
import { sendPushToAdmin } from "@/lib/push";
import { getAdminClient } from "@/lib/supabase/admin";

export type PushSub = { endpoint: string; keys: { p256dh: string; auth: string } };
type Result = { ok: true } | { ok: false; error: string };

// Sirf owner apna device subscribe kar sakta hai.
export async function savePushSubscription(sub: PushSub): Promise<Result> {
  await requireOwner();
  const db = getAdminClient();
  if (!db) return { ok: false, error: "Server isn't set up for notifications yet." };

  const endpoint = String(sub?.endpoint ?? "");
  const p256dh = String(sub?.keys?.p256dh ?? "");
  const auth = String(sub?.keys?.auth ?? "");
  if (!/^https:\/\//.test(endpoint) || endpoint.length > 1000 || !p256dh || !auth || p256dh.length > 200 || auth.length > 100) {
    return { ok: false, error: "Invalid subscription." };
  }

  const ua = ((await headers()).get("user-agent") ?? "").slice(0, 300);
  const { error } = await db
    .from("push_subscriptions")
    .upsert({ endpoint, p256dh, auth, user_agent: ua }, { onConflict: "endpoint" });
  if (error) {
    console.error("push subscribe failed", error.message);
    return { ok: false, error: "Couldn't save. Did you run supabase/push.sql?" };
  }
  return { ok: true };
}

export async function removePushSubscription(endpoint: string): Promise<Result> {
  await requireOwner();
  const db = getAdminClient();
  if (!db) return { ok: false, error: "Server isn't set up." };
  await db.from("push_subscriptions").delete().eq("endpoint", String(endpoint ?? ""));
  return { ok: true };
}

export async function sendTestPush(): Promise<{ ok: boolean; sent: number; error?: string }> {
  await requireOwner();
  const r = await sendPushToAdmin({
    title: "NDS Admin",
    body: "Notifications are working. You'll be alerted when a new lead arrives.",
    url: "/admin",
    tag: "nds-test",
  });
  if (!r.configured) return { ok: false, sent: 0, error: "VAPID keys are missing on the server." };
  if (r.sent === 0) return { ok: false, sent: 0, error: "No device is subscribed yet." };
  return { ok: true, sent: r.sent };
}