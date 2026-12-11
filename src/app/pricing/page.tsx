import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";
import CalculatorToggle from "@/components/CalculatorToggle";
import Card from "@/components/Card";
import Container from "@/components/Container";
import Faq from "@/components/Faq";
import PageHero from "@/components/PageHero";
import PlanCard from "@/components/PlanCard";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import {
  BUSINESS_PERKS,
  BUSINESS_PLANS,
  COMPARE_ROWS,
  DEAL_STEPS,
  PRICING_FAQ,
  STUDENT_PERKS,
  STUDENT_PLANS,
} from "@/lib/pricing";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing & Packages",
  description:
    "Website packages from ₹7,999 (Business Website ₹18,999) and student packages from ₹1,999. Fixed starting prices, free consultation, 50% advance.",
  alternates: { canonical: "/pricing" },
};

const perk = "rounded-full border border-line bg-white/5 px-3 py-1.5 text-xs text-fg-dim";

export default function PricingPage() {
  return (
    <>
      <PageHero
        label="Transparent Pricing"
        title={
          <>
            Packages &amp; <span className="gradient-text">Pricing</span>
          </>
        }
        subtitle="Fixed starting prices — scope and timeline discussed before you pay anything."
      />

      {/* ---------- Calculator ---------- */}
      <section className="section-y">
        <Container>
          <CalculatorToggle />
        </Container>
      </section>

      {/* ---------- Business packages ---------- */}
      <section id="business" className="section-y scroll-mt-24 border-t border-line bg-surface">
        <Container>
          <SectionHeader
            label="Business Packages"
            title={
              <>
                Standard <span className="gradient-text">Rates</span>
              </>
            }
            subtitle="For shops, businesses, agencies & professionals."
          />
          <ul className="mb-10 flex flex-wrap justify-center gap-2" aria-label="Included with every package">
            {BUSINESS_PERKS.map((p) => (
              <li key={p} className={perk}>
                ✓ {p}
              </li>
            ))}
          </ul>
          <div className="grid gap-4 lg:grid-cols-3">
            {BUSINESS_PLANS.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08} className="h-full">
                <PlanCard plan={p} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 overflow-x-auto rounded-[var(--radius-card)] border border-line">
            <table className="w-full min-w-[560px] text-left text-sm">
              <caption className="sr-only">Business package comparison</caption>
              <thead className="bg-card text-fg">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Feature
                  </th>
                  {BUSINESS_PLANS.map((p) => (
                    <th key={p.id} scope="col" className="px-4 py-3 font-semibold">
                      {p.name} {p.price}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {COMPARE_ROWS.map((r) => (
                  <tr key={r.label}>
                    <th scope="row" className="px-4 py-3 font-medium text-fg-dim">
                      {r.label}
                    </th>
                    {r.values.map((v, i) => (
                      <td key={i} className="px-4 py-3 text-fg-dim">
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </Container>
      </section>

      {/* ---------- Custom + maintenance ---------- */}
      <section className="section-y border-t border-line">
        <Container>
          <div className="grid gap-4 md:grid-cols-2">
            <Reveal className="h-full">
              <Card className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-widest text-fg-faint">
                  Beyond Packages
                </span>
                <h3 className="mt-3 font-display text-xl font-bold">Custom Solution</h3>
                <p className="mt-2 flex-1 text-sm text-fg-dim">
                  Portals, dashboards, multi-login apps, or anything unique — jo package mein fit na
                  ho, woh yahan se shuru hota hai. Pehle baat karte hain, phir scope aur price clear
                  karte hain.
                </p>
                <ul className="mt-4 space-y-1 text-sm text-fg-dim">
                  <li>✓ Tailored to your needs</li>
                  <li>✓ Free discovery call</li>
                </ul>
                <Button
                  href={waLink("Hi Nikhil! I need a custom solution. Can we discuss scope and price?")}
                  className="mt-6"
                >
                  Let&apos;s Discuss →
                </Button>
              </Card>
            </Reveal>
            <Reveal delay={0.08} className="h-full">
              <Card className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-widest text-fg-faint">
                  After Launch
                </span>
                <h3 className="mt-3 font-display text-xl font-bold">
                  Monthly Maintenance — from ₹1,499/mo
                </h3>
                <p className="mt-2 flex-1 text-sm text-fg-dim">
                  Updates, backups, small edits &amp; peace of mind after your site goes live.
                </p>
                <Button
                  href={waLink("Hi Nikhil! I want to ask about Monthly Maintenance (from ₹1,499/mo).")}
                  variant="outline"
                  className="mt-6"
                >
                  Ask on WhatsApp
                </Button>
              </Card>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------- How deals work ---------- */}
      <section className="section-y border-t border-line bg-surface">
        <Container>
          <SectionHeader
            label="Simple Process"
            title={
              <>
                How every <span className="gradient-text">deal works</span>
              </>
            }
          />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DEAL_STEPS.map((s, i) => (
              <li key={s.title} className="h-full">
                <Reveal delay={i * 0.07} className="h-full">
                  <Card>
                    <span className="font-display text-3xl font-extrabold text-fg-faint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 font-display text-[1rem] font-bold">{s.title}</h3>
                    <p className="mt-2 text-sm text-fg-dim">{s.text}</p>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-center text-sm text-fg-dim">
            Not sure which package?{" "}
            <Link href="/contact" className="font-semibold underline underline-offset-4">
              Fill the form
            </Link>{" "}
            or{" "}
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-4"
            >
              message on WhatsApp
            </a>{" "}
            — no pressure.
          </p>
        </Container>
      </section>

      {/* ---------- Student packages ---------- */}
      <section id="students" className="section-y scroll-mt-24 border-t border-line">
        <Container>
          <SectionHeader
            label="For College Students"
            title={
              <>
                Student <span className="gradient-text">Packages</span>
              </>
            }
            subtitle="Har service ka alag student price — placement, project ya club, sab ke liye budget-friendly."
          />
          <ul className="mb-10 flex flex-wrap justify-center gap-2" aria-label="Student offer terms">
            {STUDENT_PERKS.map((p) => (
              <li key={p} className={perk}>
                {p}
              </li>
            ))}
          </ul>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {STUDENT_PLANS.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 0.07} className="h-full">
                <PlanCard plan={p} />
              </Reveal>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-fg-faint">
            Regular business packages start higher —{" "}
            <a href="#business" className="underline underline-offset-4 hover:text-fg">
              view standard pricing
            </a>
            . Student offers need a valid college ID; scope is limited compared to full packages.
          </p>
        </Container>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section-y border-t border-line bg-surface">
        <Container>
          <SectionHeader
            label="Common Questions"
            title={
              <>
                Pricing <span className="gradient-text">FAQ</span>
              </>
            }
            subtitle="The questions I get asked most — check here first, then message me on WhatsApp."
          />
          <Reveal>
            <Faq items={PRICING_FAQ} />
          </Reveal>
        </Container>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="rounded-3xl border border-line-strong bg-card px-6 py-12 text-center shadow-card sm:px-12">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Ready to Start?</h2>
              <p className="mx-auto mt-4 max-w-xl text-fg-dim">
                Most clients pick the Business Website (₹18,999) — students can start from ₹1,999.
                Message me today and you&apos;ll have a clear plan tomorrow.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href={waLink()}>Book on WhatsApp →</Button>
                <Button href="/contact" variant="outline">
                  Contact Form →
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}