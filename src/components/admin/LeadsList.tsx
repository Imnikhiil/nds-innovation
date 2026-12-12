"use client";

import { useMemo, useOptimistic, useRef, useState, useTransition } from "react";
import { updateLead } from "@/app/admin/actions";
import { AdIcon } from "./icons";
import { haptic, useAdminUi } from "./ui";

export type LeadView = {
  id: string;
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
  ago: string; // "5m ago" (server par bana)
  when: string; // "12 Dec 2026, 4:30 pm"
};

const STATUSES = ["new", "contacted", "won", "lost"] as const;
type Filter = "all" | (typeof STATUSES)[number];

export default function LeadsList({ leads }: { leads: LeadView[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [q, setQ] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: leads.length, new: 0, contacted: 0, won: 0, lost: 0 };
    for (const l of leads) c[l.status] = (c[l.status] ?? 0) + 1;
    return c;
  }, [leads]);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return leads.filter((l) => {
      if (filter !== "all" && l.status !== filter) return false;
      if (!needle) return true;
      return [l.name, l.email, l.phone, l.service, l.message, l.source]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [leads, filter, q]);

  if (leads.length === 0) {
    return (
      <div className="ad-empty">
        <span className="ad-empty-ico">
          <AdIcon name="inbox" />
        </span>
        <h2>No leads yet</h2>
        <p>New enquiries from your website will show up here.</p>
      </div>
    );
  }

  return (
    <>
      <label className="ad-search">
        <AdIcon name="search" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search name, phone, message…"
          aria-label="Search leads"
          autoComplete="off"
          enterKeyHint="search"
        />
      </label>

      <div className="ad-chips" role="tablist" aria-label="Filter by status">
        {(["all", ...STATUSES] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            className={`ad-chip-btn${filter === f ? " is-on" : ""}`}
            data-status={f}
            onClick={() => {
              haptic(6);
              setFilter(f);
            }}
          >
            {f === "all" ? "All" : f}
            <span>{counts[f] ?? 0}</span>
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <div className="ad-empty ad-empty-sm">
          <p>No leads match.</p>
        </div>
      ) : (
        <ul className="ad-list">
          {shown.map((l) => (
            <li key={l.id}>
              <LeadCard lead={l} open={openId === l.id} onToggle={() => setOpenId(openId === l.id ? null : l.id)} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function LeadCard({ lead, open, onToggle }: { lead: LeadView; open: boolean; onToggle: () => void }) {
  const { toast } = useAdminUi();
  const [saving, startTransition] = useTransition();
  const [status, setStatus] = useOptimistic(lead.status);
  const notesRef = useRef<HTMLTextAreaElement>(null);

  const save = (nextStatus: string, okMessage: string) => {
    startTransition(async () => {
      setStatus(nextStatus);
      const fd = new FormData();
      fd.set("id", lead.id);
      fd.set("status", nextStatus);
      fd.set("notes", notesRef.current?.value ?? lead.notes);
      try {
        await updateLead(fd);
        toast(okMessage);
      } catch {
        toast("Couldn't save. Check your connection.", "error");
      }
    });
  };

  const wa = lead.phone
    ? `https://wa.me/${lead.phone.replace(/\D/g, "").replace(/^(\d{10})$/, "91$1")}`
    : null;

  return (
    <article className={`ad-card ad-lead${open ? " is-open" : ""}`} data-status={status}>
      <button type="button" className="ad-lead-head" aria-expanded={open} onClick={() => { haptic(5); onToggle(); }}>
        <span className="ad-avatar" aria-hidden="true">
          {lead.name.trim().charAt(0).toUpperCase() || "?"}
        </span>
        <span className="ad-lead-main">
          <span className="ad-lead-name">{lead.name}</span>
          <span className="ad-lead-sub">
            {lead.service || lead.source} · {lead.ago}
          </span>
        </span>
        <span className="ad-chip" data-status={status}>
          {status}
        </span>
        <AdIcon name="chevron" className="ad-chevron" />
        {!open && lead.message ? <span className="ad-lead-preview">{lead.message}</span> : null}
      </button>

      <div className="ad-collapse">
        <div className="ad-collapse-inner">
          <div className="ad-lead-body">
            {lead.phone || lead.email ? (
              <div className="ad-actions">
                {lead.phone ? (
                  <a className="ad-act" href={`tel:${lead.phone}`} onClick={() => haptic(8)}>
                    <AdIcon name="phone" /> Call
                  </a>
                ) : null}
                {wa ? (
                  <a className="ad-act ad-act-wa" href={wa} target="_blank" rel="noopener noreferrer" onClick={() => haptic(8)}>
                    <AdIcon name="chat" /> WhatsApp
                  </a>
                ) : null}
                {lead.email ? (
                  <a className="ad-act" href={`mailto:${lead.email}`} onClick={() => haptic(8)}>
                    <AdIcon name="mail" /> Email
                  </a>
                ) : null}
              </div>
            ) : null}

            {lead.message ? <p className="ad-msg ad-selectable">{lead.message}</p> : null}

            <dl className="ad-meta ad-selectable">
              {lead.phone ? <><dt>Phone</dt><dd>{lead.phone}</dd></> : null}
              {lead.email ? <><dt>Email</dt><dd>{lead.email}</dd></> : null}
              {lead.service ? <><dt>Service</dt><dd>{lead.service}</dd></> : null}
              {lead.budget ? <><dt>Budget</dt><dd>{lead.budget}</dd></> : null}
              <dt>Source</dt>
              <dd>{lead.source}</dd>
              <dt>Received</dt>
              <dd>{lead.when}</dd>
            </dl>

            {lead.quote != null ? (
              <details className="ad-quote">
                <summary>Quote details</summary>
                <pre className="ad-selectable">{JSON.stringify(lead.quote, null, 2)}</pre>
              </details>
            ) : null}

            <div className="ad-seg" role="radiogroup" aria-label="Lead status">
              {STATUSES.map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={status === s}
                  data-status={s}
                  className={status === s ? "is-on" : undefined}
                  disabled={saving}
                  onClick={() => {
                    if (s === status) return;
                    haptic(10);
                    save(s, `Marked as ${s}`);
                  }}
                >
                  {s}
                </button>
              ))}
            </div>

            <label className="ad-label">
              Notes
              <textarea
                ref={notesRef}
                defaultValue={lead.notes}
                rows={2}
                maxLength={4000}
                placeholder="Add a private note…"
                className="ad-input"
              />
            </label>
            <button
              type="button"
              className="ad-btn ad-btn-primary ad-btn-block"
              disabled={saving}
              onClick={() => save(status, "Notes saved")}
            >
              {saving ? "Saving…" : "Save notes"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}