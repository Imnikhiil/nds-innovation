import { Suspense } from "react";
import { connection } from "next/server";
import AdminNav from "@/components/AdminNav";
import Container from "@/components/Container";
import { requireOwner } from "@/lib/admin-auth";
import { getAdminClient } from "@/lib/supabase/admin";
import { updateLead } from "./actions";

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

const STATUSES = ["new", "contacted", "won", "lost"];

const field =
  "mt-1.5 w-full rounded-lg border border-line-strong bg-base px-3 py-2 text-sm text-fg focus:border-white/40 focus:outline-none";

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

async function Leads() {
  await connection();
  await requireOwner();
  const db = getAdminClient();
  if (!db) return <p className="text-fg-dim">SUPABASE_SERVICE_ROLE_KEY set nahi hai.</p>;

  const { data, error } = await db
    .from("leads")
    .select("id, created_at, source, name, email, phone, service, budget, message, quote, status, notes")
    .order("created_at", { ascending: false })
    .limit(200);
  if (error) return <p className="text-red-400">Load nahi hua: {error.message}</p>;

  const leads = (data ?? []) as Lead[];
  if (leads.length === 0) return <p className="text-fg-dim">Abhi koi lead nahi.</p>;

  return (
    <>
      <p className="mb-4 text-sm text-fg-dim">
        Total {leads.length} lead{leads.length > 1 ? "s" : ""} (latest pehle)
      </p>
      <ul className="space-y-4">
        {leads.map((l) => (
          <li key={l.id} className="rounded-[var(--radius-card)] border border-line bg-card p-5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-lg font-bold">{l.name}</h3>
              <span className="rounded-full border border-line-strong px-2.5 py-0.5 text-xs text-fg-dim">
                {l.source}
              </span>
              <span className="rounded-full bg-fg px-2.5 py-0.5 text-xs font-semibold text-base">
                {l.status}
              </span>
              <span className="ml-auto text-xs text-fg-faint">{fmt(l.created_at)}</span>
            </div>

            <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
              {l.email && (
                <div>
                  <dt className="inline text-fg-faint">Email: </dt>
                  <dd className="inline">
                    <a href={`mailto:${l.email}`} className="underline">
                      {l.email}
                    </a>
                  </dd>
                </div>
              )}
              {l.phone && (
                <div>
                  <dt className="inline text-fg-faint">Phone: </dt>
                  <dd className="inline">
                    <a href={`tel:${l.phone}`} className="underline">
                      {l.phone}
                    </a>{" "}
                    ·{" "}
                    <a
                      href={`https://wa.me/${l.phone.replace(/\D/g, "").replace(/^(\d{10})$/, "91$1")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      WhatsApp
                    </a>
                  </dd>
                </div>
              )}
              {l.service && (
                <div>
                  <dt className="inline text-fg-faint">Service: </dt>
                  <dd className="inline">{l.service}</dd>
                </div>
              )}
              {l.budget && (
                <div>
                  <dt className="inline text-fg-faint">Budget: </dt>
                  <dd className="inline">{l.budget}</dd>
                </div>
              )}
            </dl>

            {l.message && <p className="mt-3 whitespace-pre-wrap text-sm text-fg-dim">{l.message}</p>}

            {l.quote != null && (
              <details className="mt-3 text-sm">
                <summary className="cursor-pointer text-fg-dim">Quote details</summary>
                <pre className="mt-2 overflow-x-auto rounded-lg bg-base p-3 text-xs">
                  {JSON.stringify(l.quote, null, 2)}
                </pre>
              </details>
            )}

            <form action={updateLead} className="mt-4 grid gap-3 sm:grid-cols-[160px_1fr_auto] sm:items-end">
              <input type="hidden" name="id" value={l.id} />
              <label className="text-sm font-medium">
                Status
                <select name="status" defaultValue={l.status} className={field}>
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium">
                Notes
                <input name="notes" defaultValue={l.notes} maxLength={4000} className={field} />
              </label>
              <button
                type="submit"
                className="rounded-lg bg-fg px-5 py-2 text-sm font-semibold text-base transition-colors hover:bg-white"
              >
                Save
              </button>
            </form>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function AdminLeadsPage() {
  return (
    <section className="section-y">
      <Container className="max-w-3xl">
        <h1 className="mb-6 font-display text-3xl font-extrabold">Admin</h1>
        <AdminNav current="leads" />
        <Suspense fallback={<p className="text-fg-dim">Loading…</p>}>
          <Leads />
        </Suspense>
      </Container>
    </section>
  );
}