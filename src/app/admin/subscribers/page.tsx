import { Suspense } from "react";
import AdminNav from "@/components/AdminNav";
import Container from "@/components/Container";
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
  await requireOwner();
  const db = getAdminClient();
  if (!db) return <p className="text-fg-dim">SUPABASE_SERVICE_ROLE_KEY is not set.</p>;

  const { data, error } = await db
    .from("subscribers")
    .select("id, created_at, email, source")
    .order("created_at", { ascending: false })
    .limit(1000);
  if (error) return <p className="text-red-400">Failed to load: {error.message}</p>;

  const subs = (data ?? []) as Sub[];
  if (subs.length === 0) return <p className="text-fg-dim">No subscribers yet.</p>;

  return (
    <>
      <p className="mb-4 text-sm text-fg-dim">
        {subs.length} subscriber{subs.length > 1 ? "s" : ""} (latest first)
      </p>

      <label className="mb-6 block text-sm font-medium">
        All emails (copy for BCC)
        <textarea
          readOnly
          rows={3}
          value={subs.map((s) => s.email).join(", ")}
          className="mt-1.5 w-full rounded-lg border border-line-strong bg-base px-3 py-2 text-xs text-fg-dim focus:outline-none"
        />
      </label>

      <ul className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-card">
        {subs.map((s) => (
          <li key={s.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3 text-sm">
            <a href={`mailto:${s.email}`} className="font-medium hover:underline">
              {s.email}
            </a>
            <span className="rounded-full border border-line px-2.5 py-0.5 text-xs text-fg-dim">{s.source}</span>
            <span className="ml-auto text-xs text-fg-faint">{fmt(s.created_at)}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function AdminSubscribersPage() {
  return (
    <section className="section-y">
      <Container className="max-w-3xl">
        <h1 className="mb-6 font-display text-3xl font-extrabold">Admin</h1>
        <AdminNav current="subscribers" />
        <Suspense fallback={<p className="text-fg-dim">Loading…</p>}>
          <List />
        </Suspense>
      </Container>
    </section>
  );
}