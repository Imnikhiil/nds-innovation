"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { after } from "next/server";
import { sendLeadEmail } from "@/lib/email";
import { getAdminClient } from "@/lib/supabase/admin";
import { verifyTurnstile } from "@/lib/turnstile";

export type LeadResult = { ok: true } | { ok: false; error: string };

const MAX = { name: 100, email: 200, phone: 30, short: 120, message: 3000, quote: 3000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(fd: FormData, key: string, max: number): string {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function submitLead(fd: FormData): Promise<LeadResult> {
  // Honeypot: bots ye hidden field bhar dete hain — chup-chaap "success" bolke ignore karo.
  if (str(fd, "website", 200)) return { ok: true };

  const source = str(fd, "source", 20) === "quote" ? "quote" : "contact";
  const name = str(fd, "name", MAX.name);
  const email = str(fd, "email", MAX.email);
  const phone = str(fd, "phone", MAX.phone);
  const service = str(fd, "service", MAX.short);
  const budget = str(fd, "budget", MAX.short);
  const message = str(fd, "message", MAX.message);

  // ---- Validation (client jaisi hi, server pe dobara) ----
  if (name.length < 2) return { ok: false, error: "Please enter your name." };
  if (email && !EMAIL_RE.test(email)) return { ok: false, error: "Please enter a valid email." };
  if (phone && phone.replace(/\D/g, "").length < 10)
    return { ok: false, error: "Phone number kam se kam 10 digits ka hona chahiye." };

  if (source === "contact") {
    if (!email) return { ok: false, error: "Please enter your email." };
    if (!service) return { ok: false, error: "Please select a service." };
    if (message.length < 10) return { ok: false, error: "Please describe your project (min 10 characters)." };
  } else if (!email && !phone) {
    return { ok: false, error: "Email ya phone number do, taaki main contact kar sakun." };
  }

  // Quote JSON: sirf chhota valid object
  let quote: unknown = null;
  const rawQuote = str(fd, "quote", MAX.quote);
  if (rawQuote) {
    try {
      const parsed: unknown = JSON.parse(rawQuote);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) quote = parsed;
    } catch {
      quote = null;
    }
  }

  // ---- Spam: Turnstile + rate limit ----
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || null;

  const token = str(fd, "turnstile", 2048) || null;
  if (!(await verifyTurnstile(token, ip))) {
    return { ok: false, error: "Spam check fail hua. Page refresh karke dobara try karo." };
  }

  const db = getAdminClient();
  if (!db) {
    return { ok: false, error: "Form abhi setup mein hai. Please WhatsApp ya email se contact karo." };
  }

  const ipHash = ip
    ? createHash("sha256")
        .update(ip + (process.env.LEAD_HASH_SALT || "nds-innovation"))
        .digest("hex")
        .slice(0, 32)
    : null;

  if (ipHash) {
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count } = await db
      .from("leads")
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gte("created_at", since);
    if ((count ?? 0) >= 5) {
      return { ok: false, error: "Bahut zyada requests. Thodi der baad try karo ya WhatsApp karo." };
    }
  }

  // ---- Save ----
  const row = {
    source,
    name,
    email: email || null,
    phone: phone || null,
    service: service || null,
    budget: budget || null,
    message: message || null,
    quote,
    ip_hash: ipHash,
  };

  const { error } = await db.from("leads").insert(row);
  if (error) {
    console.error("lead insert failed", error.message);
    return { ok: false, error: "Save nahi ho paya. Please WhatsApp se contact karo." };
  }

  // Email response ke baad bhejo (user ko wait na karna pade)
  after(() => sendLeadEmail(row));

  return { ok: true };
}