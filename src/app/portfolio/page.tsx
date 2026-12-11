import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Button from "@/components/Button";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import ProjectGrid, { type ProjectItem } from "@/components/ProjectGrid";
import Reveal from "@/components/Reveal";
import { CASE_STUDIES } from "@/lib/case-studies";
import { PROJECTS } from "@/lib/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio — My Work",
  description: `Live projects by ${SITE.name}: DSEU Rajokri campus portal, RC Innovation Club website, Apex Insights, OP Kids Pre School and more — plus clearly labelled concept designs.`,
  alternates: { canonical: "/portfolio" },
};

// Filter categories + logo per project (content.ts ko chhoone ki zaroorat nahi).
// Logos public/images/projects/ mein jaate hain (WebP).
const META: Record<string, { filters: string[]; image?: string }> = {
  "dseu-portal": { filters: ["Portal"], image: "/images/projects/dseu-portal.webp" },
  "rc-innovation-club": { filters: ["Website"], image: "/images/projects/rc-club.webp" },
  "apex-insights": {
    filters: ["Website", "Client Work"],
    image: "/images/projects/apex-insights.webp",
  },
  "op-kids-institute": {
    filters: ["Website", "Client Work"],
    image: "/images/projects/op-kids.webp",
  },
  "nds-innovation": { filters: ["Website"] },
  "restaurant-app": { filters: ["Concept"] },
};

// Screenshots auto-detect hote hain: public/images/projects/screens/<slug>-desktop.webp aur <slug>-mobile.webp
// (png/jpg bhi chalega). File daalo => us project pe "Preview" button apne aap aa jata hai. Code badalna nahi padta.
const SCREENS_DIR = "images/projects/screens";
function findShot(slug: string, kind: "desktop" | "mobile"): string | undefined {
  for (const ext of ["webp", "png", "jpg", "jpeg"]) {
    const rel = `${SCREENS_DIR}/${slug}-${kind}.${ext}`;
    if (existsSync(path.join(process.cwd(), "public", rel))) return `/${rel}`;
  }
  return undefined;
}

const items: ProjectItem[] = PROJECTS.map((p) => ({
  ...p,
  filters: META[p.slug]?.filters ?? [],
  image: META[p.slug]?.image,
  shots: { desktop: findShot(p.slug, "desktop"), mobile: findShot(p.slug, "mobile") },
  hasCaseStudy: CASE_STUDIES.some((c) => c.slug === p.slug),
}));

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        label="Portfolio"
        title={
          <>
            Real Work &amp; <span className="gradient-text">Concepts</span>
          </>
        }
        subtitle="Live projects I've shipped — plus a concept design so you can see my style."
      />

      <section className="section-y">
        <Container>
          <Reveal className="mx-auto mb-10 max-w-2xl rounded-2xl border border-line bg-card px-5 py-4 text-center text-sm text-fg-dim">
            <strong className="text-fg">Transparency first.</strong> Items marked{" "}
            <span className="font-semibold text-emerald-400">Live</span> are real projects. Items marked{" "}
            <span className="font-semibold text-amber-400">Concept</span> are design samples to show my style
            — not fake client work.
          </Reveal>
          <ProjectGrid projects={items} />
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <Reveal>
            <div className="rounded-3xl border border-line-strong bg-card px-6 py-12 text-center shadow-card sm:px-12">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Have a Project in Mind?</h2>
              <p className="mx-auto mt-4 max-w-xl text-fg-dim">
                Your project could be next. I&apos;m actively taking on new clients — let&apos;s get started!
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href="/contact">Start Your Project →</Button>
                <Button href="/case-studies" variant="outline">
                  Read Case Studies
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}