import { Suspense } from "react";
import { connection } from "next/server";
import AdminSkeleton from "@/components/admin/AdminSkeleton";
import LeadsList, { type LeadView } from "@/components/admin/LeadsList";
import { requireOwner } from "@/lib/admin-auth";
import { getAdminClient } from "@/lib/supabase/admin";

type Lead = {
  id: string;
  created_at: string;
  source: string;
  name: string;
  email: string | null;
  phone: string | null;
  service: string | null;
  budget: string | null;
  message: string | null;
  quote: unknown;
  status: string;
  notes: string;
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

function ago(d: string) {
  const sec = Math.max(1, Math.round((Date.now() - new Date(d).getTime()) / 1000));
  if (sec < 60) return "just now";
  const min = Math.round(sec / 60);
  if (min < 60) return `${min}m ago`;
  const hr = Math.round(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const day = Math.round(hr / 24);
  if (day < 7) return `${day}d ago`;
  return new Date(d).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short" });
}

async function Leads() {
  await connection();
  await requireOwner();
  const db = getAdminClient();
  if (!db) return <p className="ad-error">SUPABASE_SERVICE_ROLE_KEY is not set.</p>;

  const { data, error } = await db
    .from("leads")
    .select("id, created_at, source, name, email, phone, service, budget, message, quote, status, notes")
    .order("created_at", { ascending: false })
    .limit(200);
  if (error) return <p className="ad-error">Failed to load: {error.message}</p>;

  const leads: LeadView[] = ((data ?? []) as Lead[]).map((l) => ({
    id: l.id,
    source: l.source,
    name: l.name,
    email: l.email,
    phone: l.phone,
    service: l.service,
    budget: l.budget,
    message: l.message,
    quote: l.quote,
    status: l.status,
    notes: l.notes ?? "",
    ago: ago(l.created_at),
    when: fmt(l.created_at),
  }));

  return <LeadsList leads={leads} />;
}

export default function AdminLeadsPage() {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <Leads />
    </Suspense>
  );
}