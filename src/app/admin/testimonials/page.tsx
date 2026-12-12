import { Suspense } from "react";
import AdminNav from "@/components/AdminNav";
import Container from "@/components/Container";
import { requireOwner } from "@/lib/admin-auth";
import { SITE } from "@/lib/site";
import { getAdminClient } from "@/lib/supabase/admin";
import { addTestimonial, deleteTestimonial, setTestimonialApproved } from "../actions";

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

const field =
  "mt-1.5 w-full rounded-lg border border-line-strong bg-base px-3 py-2 text-sm text-fg focus:border-white/40 focus:outline-none";

async function List() {
  await requireOwner();
  const db = getAdminClient();
  if (!db) return <p className="text-fg-dim">SUPABASE_SERVICE_ROLE_KEY is not set.</p>;

  const { data, error } = await db
    .from("testimonials")
    .select("id, created_at, name, role, quote, approved, rating, email, project, source")
    .order("created_at", { ascending: false });
  if (error) return <p className="text-red-400">Failed to load: {error.message}</p>;

  // Pending (approve hone baaki) sabse upar, phir baaki — dono groups mein latest pehle.
  const items = ((data ?? []) as T[]).sort((a, b) => Number(a.approved) - Number(b.approved));
  const pendingCount = items.filter((t) => !t.approved).length;
  if (items.length === 0) return <p className="text-fg-dim">No testimonials yet.</p>;

  return (
    <>
      {pendingCount > 0 ? (
        <p className="mb-4 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-300">
          {pendingCount} review{pendingCount > 1 ? "s" : ""} waiting for your approval.
        </p>
      ) : null}
      <ul className="space-y-4">
        {items.map((t) => (
          <li key={t.id} className="rounded-[var(--radius-card)] border border-line bg-card p-5">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display font-bold">{t.name}</h3>
              <span className="text-xs text-fg-faint">{t.role}</span>
              {t.rating ? (
                <span className="text-sm text-amber-400" aria-label={`${t.rating} out of 5 stars`}>
                  {"★".repeat(t.rating)}
                  <span className="text-white/15">{"★".repeat(5 - t.rating)}</span>
                </span>
              ) : null}
              <span
                className={`ml-auto rounded-full px-2.5 py-1 text-xs font-semibold ${
                  t.approved ? "bg-emerald-400/10 text-emerald-300" : "bg-amber-400/10 text-amber-300"
                }`}
              >
                {t.approved ? "Visible on site" : "Awaiting approval / hidden"}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-fg-dim">“{t.quote}”</p>
            <p className="mt-3 text-xs text-fg-faint">
              {t.source === "form" ? "Submitted via form" : "Added by you"} · {fmt(t.created_at)}
              {t.project ? ` · Project: ${t.project}` : ""}
              {t.email ? (
                <>
                  {" · "}
                  <a href={`mailto:${t.email}`} className="underline underline-offset-2 hover:text-fg">
                    {t.email}
                  </a>
                </>
              ) : null}
            </p>
            <div className="mt-4 flex gap-3">
              <form action={setTestimonialApproved}>
                <input type="hidden" name="id" value={t.id} />
                <input type="hidden" name="approved" value={String(!t.approved)} />
                <button
                  type="submit"
                  className="rounded-lg border border-line-strong px-4 py-1.5 text-sm font-medium transition-colors hover:bg-white/5"
                >
                  {t.approved ? "Hide" : "Approve"}
                </button>
              </form>
              <form action={deleteTestimonial}>
                <input type="hidden" name="id" value={t.id} />
                <button
                  type="submit"
                  className="rounded-lg border border-red-400/30 px-4 py-1.5 text-sm text-red-300 transition-colors hover:bg-red-400/10"
                >
                  Delete
                </button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function AdminTestimonialsPage() {
  return (
    <section className="section-y">
      <Container className="max-w-3xl">
        <h1 className="mb-6 font-display text-3xl font-extrabold">Admin</h1>
        <AdminNav current="testimonials" />

        <div className="mb-8 rounded-[var(--radius-card)] border border-line bg-card p-5">
          <h2 className="font-display text-lg font-bold">Feedback link for clients</h2>
          <p className="mt-1 text-xs text-fg-faint">
            Send this link to a client after the project. Their review arrives here as pending.
          </p>
          <input
            readOnly
            value={`${SITE.url}/feedback`}
            aria-label="Feedback link"
            className="mt-3 w-full rounded-lg border border-line-strong bg-base px-3 py-2 text-sm text-fg-dim focus:outline-none"
          />
          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              `Hi! Thank you for working with me. If you have a minute, I would love your feedback: ${SITE.url}/feedback`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm font-semibold underline underline-offset-4 hover:opacity-70"
          >
            Share on WhatsApp →
          </a>
        </div>

        <form
          action={addTestimonial}
          className="mb-10 space-y-4 rounded-[var(--radius-card)] border border-line bg-card p-5"
        >
          <h2 className="font-display text-lg font-bold">Add testimonial</h2>
          <p className="text-xs text-fg-faint">
            Only add testimonials the client has given written permission for (WhatsApp/email screenshot).
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium">
              Name *
              <input name="name" required maxLength={100} className={field} />
            </label>
            <label className="text-sm font-medium">
              Role / Company
              <input name="role" maxLength={150} className={field} />
            </label>
          </div>
          <label className="block text-sm font-medium">
            Testimonial *
            <textarea name="quote" required minLength={10} maxLength={1200} rows={4} className={field} />
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="approved" className="h-4 w-4 accent-white" />
            Show on the site now (approve)
          </label>
          <button
            type="submit"
            className="rounded-lg bg-fg px-5 py-2.5 text-sm font-semibold text-base transition-colors hover:bg-white"
          >
            Add
          </button>
        </form>

        <Suspense fallback={<p className="text-fg-dim">Loading…</p>}>
          <List />
        </Suspense>
      </Container>
    </section>
  );
}