"use client";

import { useMemo, useOptimistic, useState, useTransition } from "react";
import { deleteTestimonial, setTestimonialApproved } from "@/app/admin/actions";
import { AdIcon } from "./icons";
import { haptic, useAdminUi } from "./ui";

export type TestimonialView = {
  id: string;
  name: string;
  role: string;
  quote: string;
  approved: boolean;
  rating: number | null;
  email: string | null;
  project: string | null;
  source: string | null;
  when: string;
};

type Filter = "all" | "pending" | "visible";

export default function TestimonialsList({ items }: { items: TestimonialView[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const pending = useMemo(() => items.filter((t) => !t.approved).length, [items]);
  const shown = items.filter((t) => (filter === "all" ? true : filter === "pending" ? !t.approved : t.approved));

  if (items.length === 0) {
    return (
      <div className="ad-empty">
        <span className="ad-empty-ico">
          <AdIcon name="star" />
        </span>
        <h2>No reviews yet</h2>
        <p>Share your feedback link with clients — their reviews arrive here for approval.</p>
      </div>
    );
  }

  return (
    <>
      {pending > 0 ? (
        <div className="ad-banner ad-banner-warn" role="status">
          {pending} review{pending > 1 ? "s" : ""} waiting for your approval
        </div>
      ) : null}

      <div className="ad-chips" role="tablist" aria-label="Filter reviews">
        {(
          [
            ["all", "All", items.length],
            ["pending", "Pending", pending],
            ["visible", "Visible", items.length - pending],
          ] as const
        ).map(([key, label, n]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={filter === key}
            className={`ad-chip-btn${filter === key ? " is-on" : ""}`}
            data-status="all"
            onClick={() => {
              haptic(6);
              setFilter(key);
            }}
          >
            {label}
            <span>{n}</span>
          </button>
        ))}
      </div>

      <ul className="ad-list">
        {shown.map((t) => (
          <li key={t.id}>
            <ReviewCard t={t} />
          </li>
        ))}
      </ul>
    </>
  );
}

function ReviewCard({ t }: { t: TestimonialView }) {
  const { toast, confirm } = useAdminUi();
  const [busy, startTransition] = useTransition();
  const [approved, setApproved] = useOptimistic(t.approved);
  const [gone, setGone] = useOptimistic(false);

  const toggle = () => {
    haptic(10);
    const next = !approved;
    startTransition(async () => {
      setApproved(next);
      const fd = new FormData();
      fd.set("id", t.id);
      fd.set("approved", String(next));
      try {
        await setTestimonialApproved(fd);
        toast(next ? "Now visible on your site" : "Hidden from your site");
      } catch {
        toast("Couldn't update. Check your connection.", "error");
      }
    });
  };

  const remove = async () => {
    haptic(8);
    const ok = await confirm({
      title: "Delete this review?",
      message: `“${t.quote.slice(0, 90)}${t.quote.length > 90 ? "…" : ""}” — this can't be undone.`,
      confirmLabel: "Delete",
      danger: true,
    });
    if (!ok) return;
    startTransition(async () => {
      setGone(true);
      const fd = new FormData();
      fd.set("id", t.id);
      try {
        await deleteTestimonial(fd);
        toast("Review deleted");
      } catch {
        toast("Couldn't delete. Try again.", "error");
      }
    });
  };

  if (gone) return null;

  return (
    <article className="ad-card ad-review">
      <header className="ad-review-head">
        <span className="ad-avatar" aria-hidden="true">
          {t.name.trim().charAt(0).toUpperCase() || "?"}
        </span>
        <span className="ad-lead-main">
          <span className="ad-lead-name">{t.name}</span>
          {t.role ? <span className="ad-lead-sub">{t.role}</span> : null}
        </span>
        {t.rating ? (
          <span className="ad-stars" aria-label={`${t.rating} out of 5 stars`}>
            {"★".repeat(t.rating)}
            <span>{"★".repeat(5 - t.rating)}</span>
          </span>
        ) : null}
      </header>

      <p className="ad-quote-text ad-selectable">“{t.quote}”</p>
      <p className="ad-review-meta ad-selectable">
        {t.source === "form" ? "Submitted via form" : "Added by you"} · {t.when}
        {t.project ? ` · ${t.project}` : ""}
        {t.email ? ` · ${t.email}` : ""}
      </p>

      <div className="ad-review-foot">
        <button
          type="button"
          role="switch"
          aria-checked={approved}
          className={`ad-switch${approved ? " is-on" : ""}`}
          onClick={toggle}
          disabled={busy}
        >
          <span className="ad-switch-track">
            <span className="ad-switch-knob" />
          </span>
          <span className="ad-switch-label">{approved ? "Visible on site" : "Hidden / pending"}</span>
        </button>
        <button type="button" className="ad-icon-btn ad-icon-danger" aria-label="Delete review" onClick={remove} disabled={busy}>
          <AdIcon name="trash" />
        </button>
      </div>
    </article>
  );
}