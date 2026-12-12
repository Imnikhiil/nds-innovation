import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Logged-in user (admin login) ke liye cookie-based client.
export async function getSupabaseServer() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;

  const store = await cookies();
  return createServerClient(url, key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll(list) {
        try {
          list.forEach(({ name, value, options }) =>
            store.set(name, value, {
              ...options,
              httpOnly: true, // JS (XSS) session cookie padh na sake
              sameSite: "lax",
              secure: process.env.NODE_ENV === "production",
            }),
          );
        } catch {
          // Server Component se cookie set nahi ho sakti — proxy.ts refresh sambhalta hai.
        }
      },
    },
  });
}