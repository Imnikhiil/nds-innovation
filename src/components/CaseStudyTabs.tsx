"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { CaseStudy } from "@/lib/case-studies";
import { useHash } from "@/lib/useHash";

const chip =
  "rounded-full border border-line bg-white/5 px-2.5 py-1 text-xs text-fg-dim";

export default function CaseStudyTabs({ studies }: { studies: readonly CaseStudy[] }) {
  const [picked, setPicked] = useState<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // /case-studies#dseu-portal jaise link se seedha sahi tab khule; click karne par click jeetta hai
  const hash = useHash().slice(1);
  const fromHash = studies.findIndex((s) => s.slug === hash);
  const index = picked ?? (fromHash >= 0 ? fromHash : 0);
  const setIndex = setPicked;

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % studies.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + studies.length) % studies.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = studies.length - 1;
    else return;
    e.preventDefault();
    setIndex(next);
    tabRefs.current[next]?.focus();
  }

  const s = studies[index];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Case studies"
        className="mb-8 flex flex-wrap justify-center gap-2"
      >
        {studies.map((st, i) => (
          <button
            key={st.slug}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            role="tab"
            id={`tab-${st.slug}`}
            aria-selected={i === index}
            aria-controls={`panel-${st.slug}`}
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              i === index
                ? "border-accent-btn bg-accent-btn text-white"
                : "border-line-strong text-fg-dim hover:bg-white/5 hover:text-fg"
            }`}
          >
            {st.tabLabel}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${s.slug}`}
        aria-labelledby={`tab-${s.slug}`}
        tabIndex={0}
        className="mx-auto max-w-4xl rounded-[var(--radius-card)] border border-line bg-card p-6 shadow-card sm:p-8"
      >
        <div className="flex flex-wrap gap-2">
          {s.badges.map((b) => (
            <span
              key={b}
              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                b === "Live" ? "bg-emerald-400/10 text-emerald-400" : "bg-white/5 text-fg-dim"
              }`}
            >
              {b}
            </span>
          ))}
        </div>
        <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">{s.title}</h2>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-fg-faint">Problem</h3>
            <p className="mt-2 text-sm leading-relaxed text-fg-dim">{s.problem}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-fg-faint">Solution</h3>
            <p className="mt-2 text-sm leading-relaxed text-fg-dim">{s.solution}</p>
          </div>
        </div>

        {s.results.length > 0 ? (
          <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-line py-6 sm:grid-cols-3">
            {s.results.map((r) => (
              <div key={r.label}>
                <dd className="font-display text-2xl font-extrabold">{r.value}</dd>
                <dt className="text-xs text-fg-faint">{r.label}</dt>
              </div>
            ))}
          </dl>
        ) : null}

        <h3 className="mt-8 text-xs font-semibold uppercase tracking-widest text-fg-faint">
          Key Features
        </h3>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          {s.features.map((f) => (
            <li key={f} className="flex gap-2 text-fg-dim">
              <span className="text-emerald-400" aria-hidden="true">
                ✓
              </span>
              {f}
            </li>
          ))}
        </ul>

        <h3 className="mt-8 text-xs font-semibold uppercase tracking-widest text-fg-faint">
          Tech Stack
        </h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {s.stack.map((t) => (
            <li key={t} className={chip}>
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-8 text-sm font-semibold">
          {s.href ? (
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-70"
            >
              View Live {s.slug === "dseu-portal" ? "Portal" : "Site"} →
            </a>
          ) : (
            <span className="text-fg-faint">You&apos;re here →</span>
          )}
        </div>
      </div>
    </div>
  );
}