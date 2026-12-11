import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/Button";
import Card from "@/components/Card";
import CountUp from "@/components/CountUp";
import Container from "@/components/Container";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { STATS } from "@/lib/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${SITE.founder} ek solo freelance web developer hai (Delhi, India). Websites, PWAs aur campus tools — direct contact, no agency.`,
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    icon: "gem",
    title: "Quality Over Everything",
    text: "I'd rather do one project perfectly than ten projects poorly. Har detail matter karti hai.",
  },
  {
    icon: "search",
    title: "Transparency",
    text: "Clear pricing, no hidden costs, and open communication at every step.",
  },
  {
    icon: "book",
    title: "Always Learning",
    text: "I pick up new tools when a project needs them — not for buzzword slides.",
  },
  {
    icon: "trend",
    title: "Your Success = My Success",
    text: "If your site works well, you'll refer me. Simple as that.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Me"
        title={
          <>
            Hi, I&apos;m <span className="gradient-text">{SITE.founder}</span>
          </>
        }
        subtitle={`I run ${SITE.name} — a one-person studio for websites, PWAs, and campus tools. Based in India, clients anywhere.`}
      />

      {/* ---------- Story ---------- */}
      <section className="section-y">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_320px]">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-widest text-fg-faint">
                My Story
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                How I <span className="gradient-text">Started</span>
              </h2>
              <div className="mt-6 space-y-4 text-fg-dim">
                <p>
                  {SITE.name} is my freelance work — websites and apps for colleges, clubs, and
                  small businesses. I write the code myself and handle design too.
                </p>
                <p>
                  I&apos;m a solo developer, which means when you hire me, you work directly with
                  me — no middlemen, no agency overhead. Every project gets my full attention from
                  the first call to launch day.
                </p>
                <p>
                  I&apos;ve built real platforms for <strong className="text-fg">DSEU Rajokri Campus</strong>{" "}
                  — including the full campus portal and the{" "}
                  <strong className="text-fg">RC Innovation Club</strong> website — plus client work
                  like <strong className="text-fg">Apex Insights</strong>, alongside this site.
                </p>
                <p>Most of my work is for colleges and clubs — real projects with real users, not mockups.</p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <Card className="text-center">
                {/* nikhil.jpg ko public/images/ mein rakhna hai (WebP mein convert kar sakte ho) */}
                <Image
                  src="/images/nikhil.jpg"
                  alt={`${SITE.founder}, founder of ${SITE.name}`}
                  width={240}
                  height={240}
                  className="mx-auto h-40 w-40 rounded-full border border-line-strong object-cover"
                  priority
                />
                <h3 className="mt-5 font-display text-xl font-bold">{SITE.founder}</h3>
                <p className="text-sm text-fg-dim">Founder &amp; Developer — {SITE.name}</p>
                <dl className="mt-6 grid grid-cols-3 gap-2 border-t border-line pt-5">
                  {STATS.map((s) => (
                    <div key={s.label}>
                      <dd className="font-display text-xl font-extrabold">
                        <CountUp value={s.value} />
                      </dd>
                      <dt className="text-[11px] text-fg-faint">{s.label}</dt>
                    </div>
                  ))}
                </dl>
              </Card>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------- Values ---------- */}
      <section className="section-y border-t border-line bg-surface">
        <Container>
          <SectionHeader
            label="What Drives Me"
            title={
              <>
                My <span className="gradient-text">Values</span>
              </>
            }
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07} className="h-full">
                <Card tilt>
                  <Icon name={v.icon} tile />
                  <h3 className="mt-3 font-display text-[1rem] font-bold">{v.title}</h3>
                  <p className="mt-2 text-sm text-fg-dim">{v.text}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="py-16 sm:py-20">
        <Container>
          <Reveal className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Got a project?</h2>
            <p className="mx-auto mt-4 max-w-xl text-fg-dim">
              Tell me what you need — I&apos;ll reply with scope and price.
            </p>
            <div className="mt-8">
              <Button href="/contact">Let&apos;s Talk →</Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}