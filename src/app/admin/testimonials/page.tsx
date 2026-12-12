import { Suspense } from "react";
import { connection } from "next/server";
import AdminSkeleton from "@/components/admin/AdminSkeleton";
import TestimonialTools from "@/components/admin/TestimonialTools";
import TestimonialsList, { type TestimonialView } from "@/components/admin/TestimonialsList";
import { requireOwner } from "@/lib/admin-auth";
import { SITE } from "@/lib/site";
import { getAdminClient } from "@/lib/supabase/admin";

type T = {
  id: string;
  created_at: string;
  name: string;
  role: string;
  quote: string;
  approved: boolean;
  rating: number | null;
  email: string | null;
  project: string | null;
  source: string | null;
};

function fmt(d: string) {
  return new Date(d).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

async function List() {
  await connection();
  await requireOwner();
  const db = getAdminClient();
  if (!db) return <p className="ad-error">SUPABASE_SERVICE_ROLE_KEY is not set.</p>;

  const { data, error } = await db
    .from("testimonials")
    .select("id, created_at, name, role, quote, approved, rating, email, project, source")
    .order("created_at", { ascending: false });
  if (error) return <p className="ad-error">Failed to load: {error.message}</p>;

  // Pending (approve hone baaki) sabse upar, phir baaki — dono groups mein latest pehle.
  const items: TestimonialView[] = ((data ?? []) as T[])
    .sort((a, b) => Number(a.approved) - Number(b.approved))
    .map((t) => ({
      id: t.id,
      name: t.name,
      role: t.role ?? "",
      quote: t.quote,
      approved: t.approved,
      rating: t.rating,
      email: t.email,
      project: t.project,
      source: t.source,
      when: fmt(t.created_at),
    }));

  return <TestimonialsList items={items} />;
}

export default function AdminTestimonialsPage() {
  return (
    <>
      <TestimonialTools feedbackUrl={`${SITE.url}/feedback`} />
      <Suspense fallback={<AdminSkeleton />}>
        <List />
      </Suspense>
    </>
  );
}