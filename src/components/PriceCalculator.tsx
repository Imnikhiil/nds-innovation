"use client";

import { useMemo, useState } from "react";
import QuoteLeadForm from "@/components/QuoteLeadForm";
import { waLink } from "@/lib/site";
import { CALC_FEATURES, CALC_TYPES, RUSH_MULTIPLIER } from "@/lib/pricing";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

const field =
  "mt-1.5 w-full rounded-xl border border-line-strong bg-base px-4 py-2.5 text-sm text-fg focus:border-white/40 focus:outline-none";

export default function PriceCalculator() {
  const [typeId, setTypeId] = useState<string>("business");
  const [pages, setPages] = useState(5);
  const [picked, setPicked] = useState<string[]>([]);
  const [rush, setRush] = useState(false);
  const [saving, setSaving] = useState(false);

  const result = useMemo(() => {
    const type = CALC_TYPES.find((t) => t.id === typeId) ?? CALC_TYPES[1];
    let base: number = type.base;
    // Purane site wala same formula
    if (type.id === "business" && pages > 5) base += (pages - 5) * 2000;
    if (type.id === "landing" && pages > 1) base += (pages - 1) * 1500;

    const feats = CALC_FEATURES.filter((f) => picked.includes(f.id));
    const extras = feats.reduce((sum, f) => sum + f.price, 0);
    const total = Math.round((base + extras) * (rush ? RUSH_MULTIPLIER : 1));

    const msg = [
      "Hi Nikhil! I used your price calculator on NDS Innovation:",
      "",
      `Project: ${type.label}`,
      `Pages: ${pages}`,
      `Features: ${feats.length ? feats.map((f) => f.label).join(", ") : "Standard package"}`,
      `Timeline: ${rush ? "Rush (+20%)" : "Standard"}`,
      `Estimated: ${inr(total)}`,
      "",
      "Can we discuss the final scope and quote?",
    ].join("\n");

    return {
      total,
      time: type.time,
      link: waLink(msg),
      quote: {
        typeLabel: type.label,
        pages,
        features: feats.map((f) => f.label),
        rush,
        totalLabel: inr(total),
        time: type.time,
      },
    };
  }, [typeId, pages, picked, rush]);

  function toggle(id: string) {
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-6 rounded-[var(--radius-card)] border border-line bg-card p-6">
        <div>
          <label htmlFor="calc-type" className="text-sm font-medium">
            Project Type
          </label>
          <select
            id="calc-type"
            className={field}
            value={typeId}
            onChange={(e) => setTypeId(e.target.value)}
          >
            {CALC_TYPES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label} — from {inr(t.base)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="calc-pages" className="flex justify-between text-sm font-medium">
            <span>Number of Pages</span>
            <span className="text-fg-dim">{pages}</span>
          </label>
          <input
            id="calc-pages"
            type="range"
            min={1}
            max={20}
            value={pages}
            onChange={(e) => setPages(Number(e.target.value))}
            className="mt-3 w-full accent-white"
          />
          <p className="mt-1 text-xs text-fg-faint">
            Extra pages sirf Landing (₹1,500/page) aur Business (₹2,000/page, 5 ke baad) pe judte
            hain.
          </p>
        </div>

        <fieldset>
          <legend className="text-sm font-medium">Extra Features</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {CALC_FEATURES.map((f) => (
              <label
                key={f.id}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-line px-3 py-2.5 text-sm transition-colors hover:bg-white/5"
              >
                <input
                  type="checkbox"
                  checked={picked.includes(f.id)}
                  onChange={() => toggle(f.id)}
                  className="h-4 w-4 accent-white"
                />
                <span>
                  {f.label} <span className="text-fg-faint">(+{inr(f.price)})</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="calc-timeline" className="text-sm font-medium">
            Timeline
          </label>
          <select
            id="calc-timeline"
            className={field}
            value={rush ? "rush" : "standard"}
            onChange={(e) => setRush(e.target.value === "rush")}
          >
            <option value="standard">Standard — normal delivery</option>
            <option value="rush">Rush — 20% faster (+20%)</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col justify-center rounded-[var(--radius-card)] border border-line-strong bg-card p-6 text-center shadow-card lg:sticky lg:top-24 lg:self-start">
        <span className="text-xs font-semibold uppercase tracking-widest text-fg-faint">
          Estimated Price
        </span>
        <div
          className="mt-3 font-display text-5xl font-extrabold"
          aria-live="polite"
          aria-atomic="true"
        >
          {inr(result.total)}
        </div>
        <p className="mt-3 text-sm text-fg-dim">Ballpark only — final price after free consultation.</p>
        <p className="mt-2 text-sm text-fg-dim">⏱ ~{result.time} delivery</p>
        <a
          href={result.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-accent-btn px-5 py-3 text-sm font-semibold text-white transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:bg-accent-btn-hover"
        >
          Discuss on WhatsApp →
        </a>
        <button
          type="button"
          onClick={() => setSaving((s) => !s)}
          aria-expanded={saving}
          className="mt-3 text-sm font-semibold underline underline-offset-4 hover:opacity-70"
        >
          {saving ? "Hide" : "Or save this quote & get a call"}
        </button>
        {saving ? <QuoteLeadForm quote={result.quote} /> : null}
      </div>
    </div>
  );
}