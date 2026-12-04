import Link from "next/link";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import {
  COMMITMENTS,
  PRICING_HINT,
  PROCESS,
  PROJECTS,
  SERVICES,
  STATS,
  TECH,
  TESTIMONIALS,
  WHY,
} from "@/lib/content";
import { SITE, waLink } from "@/lib/site";

const chip =
  "rounded-full border border-line bg-white/5 px-2.5 py-1 text-[11px] text-fg-dim";

export default function Home() {
  const liveProjects = PROJECTS.filter((p) => p.kind === "Live");
  const reviews = TESTIMONIALS.filter((t) => t.verified);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(255,255,255,0.08),transparent)]"
        />
        <Container className="relative py-16 sm:py-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-3.5 py-1.5 text-xs text-fg-dim">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              {SITE.name} · Delhi, India
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
              Custom websites &amp; <span className="gradient-text">web apps</span> for businesses
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl text-base text-fg-dim sm:text-lg">
              I&apos;m {SITE.founder}, developer behind {SITE.name}. I build campus portals,
              business websites, and progressive web apps — direct contact from brief to launch, no
              agency in between.
            </p>
          </Reveal>

          <Reveal delay={0.24} className="mt-8 flex flex-wrap items-center gap-3">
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
          </Reveal>

          <Reveal delay={0.32}>
            <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-8">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt className="order-2 text-xs text-fg-faint">{s.label}</dt>
                  <dd className="text-2xl font-extrabold sm:text-3xl">{s.value}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technologies">
              {TECH.map((t) => (
                <li key={t} className={chip}>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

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
                  <h3 className="mt-3 font-display text-base font-bold">{w.title}</h3>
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
                    <h3 className="mt-3 font-display text-base font-bold">{p.title}</h3>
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
      {reviews.length > 0 ? (
        <section className="section-y border-t border-line bg-surface">
          <Container>
            <SectionHeader
              label="Client Reviews"
              title={
                <>
                  What People <span className="gradient-text">Say</span>
                </>
              }
              subtitle="Feedback from the clients I've built for."
            />
            <div className="grid gap-4 lg:grid-cols-3">
              {reviews.map((t, i) => (
                <Reveal key={t.name} delay={i * 0.08} className="h-full">
                  <Card className="flex flex-col">
                    <div className="text-amber-400" role="img" aria-label="5 out of 5 stars">
                      ★★★★★
                    </div>
                    <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-fg-dim">
                      “{t.quote}”
                    </blockquote>
                    <div className="mt-6 flex items-center gap-3">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 font-display font-bold"
                        aria-hidden="true"
                      >
                        {t.name[0]}
                      </div>
                      <div>
                        <div className="text-sm font-semibold">{t.name}</div>
                        <div className="text-xs text-fg-faint">{t.role}</div>
                      </div>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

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
                  <h3 className="mt-3 font-display text-base font-bold">{c.title}</h3>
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