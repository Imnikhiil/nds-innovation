"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireOwner } from "@/lib/admin-auth";
import { getAdminClient } from "@/lib/supabase/admin";
import { getSupabaseServer } from "@/lib/supabase/server";

export type LoginState = { error: string } | null;

export async function login(_prev: LoginState, fd: FormData): Promise<LoginState> {
  const email = String(fd.get("email") ?? "").trim();
  const password = String(fd.get("password") ?? "");
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

  const supabase = await getSupabaseServer();
  if (!supabase || !adminEmail) return { error: "Admin setup incomplete (check your environment variables)." };
  if (!email || !password) return { error: "Enter both email and password." };
  // Sirf owner email ko login try karne do
  if (email.toLowerCase() !== adminEmail) return { error: "Invalid email ya password." };

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "Invalid email ya password." };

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