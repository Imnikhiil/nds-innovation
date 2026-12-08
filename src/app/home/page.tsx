import Link from "next/link";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Container from "@/components/Container";
import HeroBackdrop from "@/components/HeroBackdrop";
import HeroMockup from "@/components/HeroMockup";
import HeroParticles from "@/components/HeroParticles";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import TechMarquee from "@/components/TechMarquee";
import TestimonialsSection from "@/components/TestimonialsSection";
import TypingText from "@/components/TypingText";
import {
  COMMITMENTS,
  PRICING_HINT,
  PROCESS,
  PROJECTS,
  SERVICES,
  STATS,
  WHY,
} from "@/lib/content";
import { SITE, waLink } from "@/lib/site";

const chip =
  "rounded-full border border-line bg-white/5 px-2.5 py-1 text-[11px] text-fg-dim";

// Hero entrance animation ka delay (CSS variable --d)
const delay = (sec: number) => ({ "--d": `${sec}s` }) as React.CSSProperties;

export default function Home() {
  const liveProjects = PROJECTS.filter((p) => p.kind === "Live");

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero" id="home">
        <HeroParticles />
        <HeroBackdrop />
        <Container className="hero-inner">
          <div className="hero-layout">
            <div className="hero-content">
              <h1 className="hero-title">
                <span className="hero-line hero-anim" style={delay(0.2)}>
                  Custom websites &amp; web apps
                </span>
                <span className="hero-line hero-line-typing hero-anim" style={delay(0.35)}>
                  for <TypingText />
                </span>
              </h1>

              <p className="hero-desc hero-anim" style={delay(0.5)}>
                I&apos;m <strong>{SITE.founder}</strong>, developer behind{" "}
                <strong>{SITE.name}</strong>. I build campus portals, business websites, and
                progressive web apps — direct contact from brief to launch, no agency in between.
              </p>

              <div className="hero-actions hero-anim" style={delay(0.65)}>
                <Button href={waLink()}>Message on WhatsApp</Button>
                <Button href="/pricing" variant="outline">
                  See packages
                </Button>
                <Link
                  href="/pricing#students"
                  className="px-2 text-sm text-fg-dim underline-offset-4 transition-colors hover:text-fg hover:underline"
                >
                  For College Students →
                </Link>
              </div>

              <div className="hero-stats hero-anim" style={delay(0.8)}>
                {STATS.map((s) => (
                  <div key={s.label} className="stat-item">
                    <strong>{s.value}</strong>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-visual hero-anim" style={delay(0.5)}>
              <HeroMockup />
            </div>
          </div>
        </Container>
      </section>

      <TechMarquee />

      {/* ---------- Services ---------- */}
      <section id="services" className="section-y border-t border-line bg-surface">
        <Container>
          <SectionHeader
            label="What I Offer"
            title={
              <>
                What I <span className="gradient-text">Build</span>
              </>
            }
            subtitle="Websites, apps, and campus tools — priced clearly, built by one person."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.07} className="h-full">
                <Card>
                  <div className="text-3xl" aria-hidden="true">
                    {s.icon}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm text-fg-dim">{s.short}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {s.highlights.map((h) => (
                      <li key={h} className={chip}>
                        {h}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services#${s.slug}`}
                    className="mt-5 inline-block text-sm font-semibold text-fg transition-opacity hover:opacity-70"
                  >
                    Explore →
                  </Link>
                </Card>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-4 text-center">
            <p className="text-fg-dim">Need something custom that doesn&apos;t fit a package?</p>
            <Button href="/contact" variant="outline">
              Let&apos;s build it →
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* ---------- Why me ---------- */}
      <section className="section-y border-t border-line">
        <Container>
          <SectionHeader
            label="Why Choose Me"
            title={
              <>
                Why Work <span className="gradient-text">With Me</span>
              </>
            }
            subtitle="Solo developer — you get me, not a sales team or junior dev."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.07} className="h-full">
                <Card>
                  <div className="text-2xl" aria-hidden="true">
                    {w.icon}
                  </div>
                  <h3 className="mt-3 font-display text-[1rem] font-bold">{w.title}</h3>
                  <p className="mt-2 text-sm text-fg-dim">{w.text}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- Process ---------- */}
      <section className="section-y border-t border-line bg-surface">
        <Container>
          <SectionHeader
            label="My Process"
            title={
              <>
                How We&apos;ll <span className="gradient-text">Work Together</span>
              </>
            }
            subtitle="Five steps — no confusing agency process."
          />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS.map((p, i) => (
              <li key={p.step} className="h-full">
                <Reveal delay={i * 0.07} className="h-full">
                  <Card>
                    <span className="font-display text-3xl font-extrabold text-fg-faint">
                      {p.step}
                    </span>
                    <h3 className="mt-3 font-display text-[1rem] font-bold">{p.title}</h3>
                    <p className="mt-2 text-sm text-fg-dim">{p.text}</p>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- Work ---------- */}
      <section className="section-y border-t border-line">
        <Container>
          <SectionHeader
            label="My Work"
            title={
              <>
                Real <span className="gradient-text">Work</span>
              </>
            }
            subtitle="Honest showcase — live projects I've built."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {liveProjects.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 0.08} className="h-full">
                <Card className="flex flex-col">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 font-semibold text-emerald-400">
                      Live
                    </span>
                    <span className="text-fg-faint">{p.category}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold">{p.title}</h3>
                  <p className="mt-1 text-sm text-fg">{p.tagline}</p>
                  <p className="mt-3 flex-1 text-sm text-fg-dim">{p.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <li key={t} className={chip}>
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 text-sm font-semibold">
                    {p.href ? (
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-opacity hover:opacity-70"
                      >
                        View {p.category === "Portal" ? "Portal" : "Site"} →
                      </a>
                    ) : (
                      <span className="text-fg-faint">You&apos;re here →</span>
                    )}
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex flex-wrap justify-center gap-3">
            <Button href="/portfolio">View All Work →</Button>
            <Button href="/case-studies" variant="outline">
              Read Case Studies →
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* ---------- Testimonials ---------- */}
      <TestimonialsSection />

      {/* ---------- Commitment ---------- */}
      <section className="section-y border-t border-line">
        <Container>
          <SectionHeader
            label="My Commitment"
            title={
              <>
                What You Can <span className="gradient-text">Expect</span>
              </>
            }
            subtitle="Fixed packages, clear revision rounds, support after launch."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {COMMITMENTS.map((c, i) => (
              <Reveal key={c.step} delay={i * 0.08} className="h-full">
                <Card>
                  <span className="font-display text-3xl font-extrabold text-fg-faint">
                    {c.step}
                  </span>
                  <h3 className="mt-3 font-display text-[1rem] font-bold">{c.title}</h3>
                  <p className="mt-2 text-sm text-fg-dim">{c.text}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="pb-20">
        <Container>
          <Reveal>
            <div className="rounded-3xl border border-line-strong bg-card px-6 py-12 text-center shadow-card sm:px-12">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Need a site or app?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-fg-dim">
                Business from {PRICING_HINT.business} · Students from {PRICING_HINT.student} —
                message me, we&apos;ll figure out scope.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href={waLink()}>Book on WhatsApp →</Button>
                <Button href="/pricing" variant="outline">
                  View All Packages →
                </Button>
                <Button href="/pricing#students" variant="outline">
                  Explore Student Plans →
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}