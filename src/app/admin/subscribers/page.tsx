import { Suspense } from "react";
import { connection } from "next/server";
import AdminSkeleton from "@/components/admin/AdminSkeleton";
import SubscribersList, { type SubscriberView } from "@/components/admin/SubscribersList";
import { requireOwner } from "@/lib/admin-auth";
import { getAdminClient } from "@/lib/supabase/admin";

type Sub = { id: string; created_at: string; email: string; source: string };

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
    .from("subscribers")
    .select("id, created_at, email, source")
    .order("created_at", { ascending: false })
    .limit(1000);
  if (error) return <p className="ad-error">Failed to load: {error.message}</p>;

  const subs: SubscriberView[] = ((data ?? []) as Sub[]).map((s) => ({
    id: s.id,
    email: s.email,
    source: s.source,
    when: fmt(s.created_at),
  }));

  return <SubscribersList subs={subs} />;
}

export default function AdminSubscribersPage() {
  return (
    <Suspense fallback={<AdminSkeleton rows={6} />}>
      <List />
    </Suspense>
  );
}