"use server";

import { headers } from "next/headers";
import { after } from "next/server";
import { sendFeedbackEmail } from "@/lib/email";
import { hashIp } from "@/lib/ip-hash";
import { notifyNewReview } from "@/lib/push";
import { getAdminClient } from "@/lib/supabase/admin";
import { verifyTurnstile } from "@/lib/turnstile";

export type FeedbackResult = { ok: true } | { ok: false; error: string };

const EMAIL_RE = /^[A-Za-z0-9._'+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;

function str(fd: FormData, key: string, max: number): string {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function submitFeedback(fd: FormData): Promise<FeedbackResult> {
  // Honeypot: bots ye hidden field bhar dete hain — chup-chaap "success" bolke ignore karo.
  if (str(fd, "website", 200)) return { ok: true };

  const name = str(fd, "name", 100);
  const role = str(fd, "role", 150);
  const project = str(fd, "project", 150);
  const email = str(fd, "email", 200);
  const quote = str(fd, "quote", 800);
  const rating = Number.parseInt(str(fd, "rating", 2), 10);
  const consent = fd.get("consent") === "on";

  // ---- Validation (client jaisi hi, server pe dobara) ----
  if (name.length < 2) return { ok: false, error: "Please enter your name." };
  if (!Number.isInteger(rating) || rating < 1 || rating > 5)
    return { ok: false, error: "Please choose a star rating." };
  if (quote.length < 20) return { ok: false, error: "Please write at least 20 characters in your review." };
  if (email && !EMAIL_RE.test(email)) return { ok: false, error: "Please enter a valid email." };
  if (!consent) return { ok: false, error: "Please tick the permission box so I can show your review." };

  // ---- Spam: Turnstile + rate limit ----
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || null;

  const token = str(fd, "turnstile", 2048) || null;
  if (!(await verifyTurnstile(token, ip))) {
    return { ok: false, error: "Spam check failed. Please refresh the page and try again." };
  }

  const db = getAdminClient();
  if (!db) return { ok: false, error: "The form is still being set up. Please send your feedback on WhatsApp." };

  const ipHash = ip ? hashIp(ip) : null;
  if (ip && !ipHash) {
    console.error("LEAD_HASH_SALT missing or too short — form blocked");
    return { ok: false, error: "The form is still being set up. Please send your feedback on WhatsApp." };
  }

  if (ipHash) {
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count } = await db
      .from("testimonials")
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gte("created_at", since);
    if ((count ?? 0) >= 3) {
      return { ok: false, error: "Too many submissions. Please try again later or message me on WhatsApp." };
    }
  }

  // ---- Save: HAMESHA approved=false. Site pe tabhi aayega jab aap admin se approve karoge. ----
  const { error } = await db.from("testimonials").insert({
    name,
    role,
    quote,
    rating,
    email: email || null,
    project: project || null,
    approved: false,
    source: "form",
    ip_hash: ipHash,
  });
  if (error) {
    console.error("feedback insert failed", error.message);
    return { ok: false, error: "Could not save your feedback. Please send it on WhatsApp." };
  }

  after(() => sendFeedbackEmail({ name, role, project, email, quote, rating }));
  after(() => notifyNewReview({ name, rating }));

  return { ok: true };
}