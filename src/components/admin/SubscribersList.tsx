"use client";

import { useMemo, useState } from "react";
import { AdIcon } from "./icons";
import { haptic, useAdminUi } from "./ui";

export type SubscriberView = { id: string; email: string; source: string; when: string };

export default function SubscribersList({ subs }: { subs: SubscriberView[] }) {
  const { toast } = useAdminUi();
  const [q, setQ] = useState("");

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return needle ? subs.filter((s) => s.email.toLowerCase().includes(needle)) : subs;
  }, [subs, q]);

  const copyAll = async () => {
    haptic(10);
    try {
      await navigator.clipboard.writeText(shown.map((s) => s.email).join(", "));
      toast(`${shown.length} email${shown.length === 1 ? "" : "s"} copied`);
    } catch {
      toast("Couldn't copy", "error");
    }
  };

  if (subs.length === 0) {
    return (
      <div className="ad-empty">
        <span className="ad-empty-ico">
          <AdIcon name="mail" />
        </span>
        <h2>No subscribers yet</h2>
        <p>People who download your checklist will appear here.</p>
      </div>
    );
  }

  return (
    <>
      <div className="ad-stat">
        <div>
          <strong>{subs.length}</strong>
          <span>subscriber{subs.length === 1 ? "" : "s"}</span>
        </div>
        <button type="button" className="ad-btn ad-btn-secondary ad-btn-sm" onClick={copyAll}>
          <AdIcon name="copy" /> Copy {q ? "results" : "all"}
        </button>
      </div>

      <label className="ad-search">
        <AdIcon name="search" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search email…"
          aria-label="Search subscribers"
          autoComplete="off"
          enterKeyHint="search"
        />
      </label>

      <ul className="ad-card ad-rows">
        {shown.map((s) => (
          <li key={s.id}>
            <a href={`mailto:${s.email}`} className="ad-row-item" onClick={() => haptic(6)}>
              <span className="ad-avatar" aria-hidden="true">
                {s.email.charAt(0).toUpperCase()}
              </span>
              <span className="ad-lead-main">
                <span className="ad-lead-name ad-ellipsis">{s.email}</span>
                <span className="ad-lead-sub">
                  {s.source} · {s.when}
                </span>
              </span>
              <AdIcon name="mail" className="ad-row-ico" />
            </a>
          </li>
        ))}
      </ul>
      {shown.length === 0 ? <p className="ad-empty-sm ad-empty">No subscribers match.</p> : null}
    </>
  );
}