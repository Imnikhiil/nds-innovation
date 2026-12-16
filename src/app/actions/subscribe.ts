"use server";

import { headers } from "next/headers";
import { makeDownloadToken } from "@/lib/download-token";
import { hashIp } from "@/lib/ip-hash";
import { getAdminClient } from "@/lib/supabase/admin";
import { verifyTurnstile } from "@/lib/turnstile";

export type SubscribeResult = { ok: true; token: string } | { ok: false; error: string };

const EMAIL_RE = /^[A-Za-z0-9._'+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;

function str(fd: FormData, key: string, max: number): string {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function subscribeForChecklist(fd: FormData): Promise<SubscribeResult> {
  // Honeypot: bot ko "success" dikhao par kuch save mat karo (token bhi nahi diya jaata).
  if (str(fd, "website", 200)) return { ok: false, error: "Something went wrong. Please try again." };

  const email = str(fd, "email", 200).toLowerCase();
  const source = str(fd, "source", 80).replace(/[^a-z0-9/_-]/gi, "") || "checklist";
  if (!EMAIL_RE.test(email)) return { ok: false, error: "Please enter a valid email address." };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || null;

  const token = str(fd, "turnstile", 2048) || null;
  if (!(await verifyTurnstile(token, ip))) {
    return { ok: false, error: "Spam check failed. Please refresh the page and try again." };
  }

  const db = getAdminClient();
  if (!db) return { ok: false, error: "This is still being set up. Please message me on WhatsApp for the checklist." };

  const ipHash = ip ? hashIp(ip) : null;
  if (ip && !ipHash) {
    console.error("LEAD_HASH_SALT missing or too short — form blocked");
    return { ok: false, error: "This is still being set up. Please message me on WhatsApp for the checklist." };
  }

  if (ipHash) {
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count } = await db
      .from("subscribers")
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gte("created_at", since);
    if ((count ?? 0) >= 5) return { ok: false, error: "Too many requests. Please try again in a while." };
  }

  // Same email dobara aaye (unique index) to error nahi — user ko download milna chahiye.
  const { error } = await db.from("subscribers").insert({ email, source, ip_hash: ipHash });
  if (error && error.code !== "23505") {
    console.error("subscriber insert failed", error.message);
    return { ok: false, error: "Could not save your email. Please try again or message me on WhatsApp." };
  }

  try {
    return { ok: true, token: makeDownloadToken() };
  } catch (e) {
    console.error("download token failed", e);
    return { ok: false, error: "The download is temporarily unavailable. Please message me on WhatsApp." };
  }
}