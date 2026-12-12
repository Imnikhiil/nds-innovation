import Image from "next/image";
import type { Project } from "@/lib/content";
import { getShot } from "@/lib/shots";

// Project -> logo (public/images/...). Naya project add karo to yaha ek line add karna.
const IMAGES: Record<string, string> = {
  "nds-innovation": "/images/nds-logo-square.png",
  "dseu-portal": "/images/projects/dseu-portal.webp",
  "rc-innovation-club": "/images/projects/rc-club.webp",
  "apex-insights": "/images/projects/apex-insights.webp",
  "op-kids-institute": "/images/projects/op-kids.webp",
};

const CARD_W = 340 + 24; // card + margin
const SPEED = 70; // px per second

function Card({ p, clone }: { p: Project; clone?: boolean }) {
  const shot = getShot(p.slug, "desktop");
  const img = shot ?? IMAGES[p.slug];
  return (
    <article className="work-card card-fx border-beam" data-spot="" aria-hidden={clone || undefined}>
      <div className="work-thumb">
        {img ? (
          <Image
            src={img}
            alt={clone ? "" : p.title}
            fill
            sizes="340px"
            className={`work-thumb-img${shot ? " is-shot" : ""}`}
          />
        ) : null}
        <div className="thumb-shine" aria-hidden="true" />
      </div>
      <div className="work-info">
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 font-semibold text-emerald-400">
            Live
          </span>
          <span className="rounded-full bg-white/5 px-2.5 py-1 text-fg-dim">{p.category}</span>
          {p.tags.slice(0, 1).map((t) => (
            <span key={t} className="rounded-full bg-white/5 px-2.5 py-1 text-fg-dim">
              {t}
            </span>
          ))}
        </div>
        <h3 className="mt-3 font-display text-[1rem] font-bold leading-snug">{p.title}</h3>
        <p className="work-meta mt-1 text-xs text-fg">{p.tagline}</p>
        <p className="work-desc mt-2 text-sm text-fg-dim">{p.description}</p>
        <div className="mt-4 text-sm font-semibold">
          {p.href ? (
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={clone ? -1 : undefined}
              className="transition-opacity hover:opacity-70"
            >
              View {p.category === "Portal" ? "Portal" : "Site"} →
            </a>
          ) : (
            <span className="text-fg-faint">You&apos;re here →</span>
          )}
        </div>
      </div>
    </article>
  );
}

// Auto-scrolling cards (hover par pause). Doosri copy aria-hidden hai -> -50% par seamless loop.
export default function WorkMarquee({ projects }: { projects: readonly Project[] }) {
  const duration = Math.max(30, Math.round((projects.length * CARD_W) / SPEED));
  return (
    <div className="work-marquee" aria-label="Live projects">
      <div
        className="work-marquee-track"
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        {projects.map((p) => (
          <Card key={p.slug} p={p} />
        ))}
        {projects.map((p) => (
          <Card key={`${p.slug}-clone`} p={p} clone />
        ))}
      </div>
    </div>
  );
}