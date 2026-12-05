import { cacheLife, cacheTag } from "next/cache";
import { getAdminClient } from "@/lib/supabase/admin";

export type PublicTestimonial = { name: string; role: string; quote: string };

// Approved testimonials DB se. Cache hoti hain; admin approve/hide kare to tag "testimonials" refresh hota hai.
export async function getApprovedTestimonials(): Promise<PublicTestimonial[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("testimonials");

  const db = getAdminClient();
  if (!db) return [];
  const { data, error } = await db
    .from("testimonials")
    .select("name, role, quote")
    .eq("approved", true)
    .order("created_at", { ascending: false })
    .limit(12);
  if (error) {
    console.error("testimonials fetch failed", error.message);
    return [];
  }
  return data ?? [];
}