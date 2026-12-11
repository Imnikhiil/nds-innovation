"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Card from "@/components/Card";
import DeviceModal, { type Shots } from "@/components/DeviceModal";

export type ProjectItem = {
  slug: string;
  kind: "Live" | "Concept";
  category: string;
  title: string;
  tagline: string;
  description: string;
  tags: readonly string[];
  href: string | null;
  filters: readonly string[];
  image?: string;
  shots?: Shots;
  hasCaseStudy: boolean;
};

const FILTERS = ["All", "Website", "Portal", "Client Work", "Concept"] as const;

export default function ProjectGrid({ projects }: { projects: readonly ProjectItem[] }) {
  const [active, setActive] = useState<(typeof FILTERS)[number]>("All");
  const [preview, setPreview] = useState<ProjectItem | null>(null);
  const shown = active === "All" ? projects : projects.filter((p) => p.filters.includes(active));

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap justify-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setActive(f)}
            aria-pressed={active === f}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              active === f
                ? "border-accent-btn bg-accent-btn text-white"
                : "border-line-strong text-fg-dim hover:bg-white/5 hover:text-fg"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2" aria-live="polite">
        {shown.map((p) => (
          <Card key={p.slug} className="flex flex-col">
            <div className="flex items-center gap-3">
              {p.image ? (
                <Image
                  src={p.image}
                  alt=""
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-xl bg-white object-contain p-1"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/5 text-2xl"
                >
                  {p.kind === "Concept" ? "🍽️" : "✦"}
                </div>
              )}
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span
                  className={`rounded-full px-2.5 py-1 font-semibold ${
                    p.kind === "Live"
                      ? "bg-emerald-400/10 text-emerald-400"
                      : "bg-amber-400/10 text-amber-400"
                  }`}
                >
                  {p.kind}
                </span>
                <span className="text-fg-faint">{p.category}</span>
              </div>
            </div>

            <h3 className="mt-4 font-display text-lg font-bold">{p.title}</h3>
            <p className="mt-1 text-sm text-fg">{p.tagline}</p>
            <p className="mt-3 flex-1 text-sm text-fg-dim">{p.description}</p>

            <ul className="mt-4 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-line bg-white/5 px-2.5 py-1 text-[11px] text-fg-dim"
                >
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              {p.shots?.desktop || p.shots?.mobile ? (
                <button
                  type="button"
                  onClick={() => setPreview(p)}
                  className="text-accent transition-opacity hover:opacity-70"
                >
                  Preview ▢
                </button>
              ) : null}
              {p.href ? (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-70"
                >
                  View {p.category === "Portal" ? "Portal" : "Site"} →
                </a>
              ) : p.kind === "Live" ? (
                <span className="text-fg-faint">You&apos;re here →</span>
              ) : null}
              {p.hasCaseStudy ? (
                <Link href={`/case-studies#${p.slug}`} className="transition-opacity hover:opacity-70">
                  Case Study →
                </Link>
              ) : null}
            </div>
          </Card>
        ))}
      </div>

      {preview?.shots ? (
        <DeviceModal
          key={preview.slug}
          title={preview.title}
          category={preview.category}
          href={preview.href}
          shots={preview.shots}
          onClose={() => setPreview(null)}
        />
      ) : null}
    </div>
  );
}