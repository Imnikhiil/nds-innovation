import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Service-role client: RLS bypass karta hai. SIRF server code (actions, server components) mein use karo.
// Kabhi "use client" file mein import mat karna.
let cached: SupabaseClient | null = null;

export function getAdminClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  cached ??= createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return cached;
}