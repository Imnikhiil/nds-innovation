import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { SERVICES } from "@/lib/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: `${SITE.name} services: website development, PWA apps, e-commerce, UI/UX design, maintenance and custom web solutions — based in Delhi, serving clients anywhere.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="My Services"
        title={
          <>
            What I <span className="gradient-text">Build</span>
          </>
        }
        subtitle="Websites, PWAs, stores, and custom tools — fixed packages or scoped to your project."
      />

      <section className="section-y">
        <Container>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              // id = home page ke "Explore →" links (/services#slug) ke liye
              <Reveal key={s.slug} delay={(i % 3) * 0.07} className="h-full">
                <div id={s.slug} className="h-full scroll-mt-24">
                  <Card className="flex flex-col">
                    <div className="text-3xl" aria-hidden="true">
                      {s.icon}
                    </div>
                    <h2 className="mt-4 font-display text-xl font-bold">{s.title}</h2>
                    <p className="mt-2 text-sm text-fg-dim">{s.long}</p>
                    <ul className="mt-5 grid flex-1 grid-cols-2 gap-x-3 gap-y-2 text-sm">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-fg-dim">
                          <span className="text-emerald-400" aria-hidden="true">
                            ✓
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/pricing"
                      className="mt-6 inline-block text-sm font-semibold transition-opacity hover:opacity-70"
                    >
                      View Packages →
                    </Link>
                  </Card>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <Reveal>
            <div className="rounded-3xl border border-line-strong bg-card px-6 py-12 text-center shadow-card sm:px-12">
              <h2 className="text-3xl font-extrabold tracking-tight">Not Sure What You Need?</h2>
              <p className="mx-auto mt-4 max-w-xl text-fg-dim">
                Let&apos;s chat — free consultation, no pressure. Just tell me what you need and
I&apos;ll take care of the rest.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href="/pricing">See Packages &amp; Prices →</Button>
                <Button href="/contact" variant="outline">
                  Contact Me
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}