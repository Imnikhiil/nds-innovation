"use server";

import { createHash } from "node:crypto";
import { revalidatePath, updateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { requireOwner } from "@/lib/admin-auth";
import { sendSecurityAlert } from "@/lib/email";
import { getAdminClient } from "@/lib/supabase/admin";
import { getSupabaseServer } from "@/lib/supabase/server";

export type LoginState = { error: string } | null;

// ---- Login brute-force protection ----
// Ek source (IP-hash) se 15 min mein 5 galat attempts => 15 min ke liye lock (+ email alert).
// Poori site par 15 min mein 30 galat attempts => sabke liye pause (distributed guessing roko).
const LOCK_MINUTES = 15;
const MAX_FAILS_PER_SOURCE = 5;
const MAX_FAILS_GLOBAL = 30;

async function sourceHash(): Promise<string> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  return createHash("sha256")
    .update(ip + (process.env.LEAD_HASH_SALT || "nds-innovation"))
    .digest("hex")
    .slice(0, 32);
}

export async function login(_prev: LoginState, fd: FormData): Promise<LoginState> {
  const email = String(fd.get("email") ?? "").trim();
  const password = String(fd.get("password") ?? "");
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

  const supabase = await getSupabaseServer();
  if (!supabase || !adminEmail) return { error: "Admin setup incomplete (check your environment variables)." };
  if (!email || !password) return { error: "Enter both email and password." };

  const db = getAdminClient();
  const src = await sourceHash();
  const since = new Date(Date.now() - LOCK_MINUTES * 60 * 1000).toISOString();

  if (db) {
    const [mine, all] = await Promise.all([
      db.from("auth_attempts").select("id", { count: "exact", head: true }).eq("ip_hash", src).gte("created_at", since),
      db.from("auth_attempts").select("id", { count: "exact", head: true }).gte("created_at", since),
    ]);
    if ((mine.count ?? 0) >= MAX_FAILS_PER_SOURCE || (all.count ?? 0) >= MAX_FAILS_GLOBAL) {
      return { error: `Too many failed attempts. Please wait ${LOCK_MINUTES} minutes and try again.` };
    }
  }

  // Sirf owner email ko login try karne do (galat email bhi attempt ginta hai)
  const ok = email.toLowerCase() === adminEmail && !(await supabase.auth.signInWithPassword({ email, password })).error;

  if (!ok) {
    if (db) {
      await db.from("auth_attempts").insert({ ip_hash: src });
      // purani entries saaf
      await db.from("auth_attempts").delete().lt("created_at", new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString());
      const { count } = await db
        .from("auth_attempts")
        .select("id", { count: "exact", head: true })
        .eq("ip_hash", src)
        .gte("created_at", since);
      if (count === MAX_FAILS_PER_SOURCE) after(() => sendSecurityAlert(MAX_FAILS_PER_SOURCE));
    }
    return { error: "Invalid email ya password." };
  }

  if (db) await db.from("auth_attempts").delete().eq("ip_hash", src);
  redirect("/admin");
}

export async function logout() {
  const supabase = await getSupabaseServer();
  await supabase?.auth.signOut();
  redirect("/admin/login");
}

const STATUSES = ["new", "contacted", "won", "lost"];

export async function updateLead(fd: FormData) {
  await requireOwner();
  const db = getAdminClient();
  if (!db) return;

  const id = String(fd.get("id") ?? "");
  const status = String(fd.get("status") ?? "");
  const notes = String(fd.get("notes") ?? "").slice(0, 4000);
  if (!id || !STATUSES.includes(status)) return;

  await db.from("leads").update({ status, notes }).eq("id", id);
  revalidatePath("/admin");
}

export async function addTestimonial(fd: FormData) {
  await requireOwner();
  const db = getAdminClient();
  if (!db) return;

  const name = String(fd.get("name") ?? "").trim().slice(0, 100);
  const role = String(fd.get("role") ?? "").trim().slice(0, 150);
  const quote = String(fd.get("quote") ?? "").trim().slice(0, 1200);
  const approved = fd.get("approved") === "on";
  if (!name || quote.length < 10) return;

  await db.from("testimonials").insert({ name, role, quote, approved });
  updateTag("testimonials");
  revalidatePath("/admin/testimonials");
}

export async function setTestimonialApproved(fd: FormData) {
  await requireOwner();
  const db = getAdminClient();
  if (!db) return;

  const id = String(fd.get("id") ?? "");
  const approved = fd.get("approved") === "true";
  if (!id) return;

  await db.from("testimonials").update({ approved }).eq("id", id);
  updateTag("testimonials");
  revalidatePath("/admin/testimonials");
}

export async function deleteTestimonial(fd: FormData) {
  await requireOwner();
  const db = getAdminClient();
  if (!db) return;

  const id = String(fd.get("id") ?? "");
  if (!id) return;

  await db.from("testimonials").delete().eq("id", id);
  updateTag("testimonials");
  revalidatePath("/admin/testimonials");
}