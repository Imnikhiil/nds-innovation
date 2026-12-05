import { redirect } from "next/navigation";
import { getSupabaseServer } from "@/lib/supabase/server";

// Sirf ADMIN_EMAIL wala logged-in user "owner" hai. Baaki sab ko login page pe bhej do.
export async function requireOwner() {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const supabase = await getSupabaseServer();
  if (!adminEmail || !supabase) redirect("/admin/login?setup=1");

  const { data } = await supabase.auth.getUser();
  const email = data.user?.email?.toLowerCase();
  if (!email || email !== adminEmail) redirect("/admin/login");
  return data.user!;
}

export async function isOwner(): Promise<boolean> {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const supabase = await getSupabaseServer();
  if (!adminEmail || !supabase) return false;
  const { data } = await supabase.auth.getUser();
  return data.user?.email?.toLowerCase() === adminEmail;
}