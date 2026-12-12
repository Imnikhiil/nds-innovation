import Link from "next/link";
import Card from "@/components/Card";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { TESTIMONIALS } from "@/lib/content";
import { getApprovedTestimonials } from "@/lib/testimonials";

function Stars({ rating }: { rating: number }) {
  return (
    <div role="img" aria-label={`${rating} out of 5 stars`} className="tracking-wide">
      <span className="text-amber-400">{"★".repeat(rating)}</span>
      <span className="text-white/15">{"★".repeat(5 - rating)}</span>
    </div>
  );
}

// content.ts ke verified + admin se approve hue (DB) testimonials. Kuch bhi na ho to section hi nahi dikhta.
export default async function TestimonialsSection() {
  const fromDb = await getApprovedTestimonials();
  const staticOnes = TESTIMONIALS.filter((t) => t.verified).map(({ quote, name, role }) => ({
    quote,
    name,
    role,
    rating: 5,
  }));
  const reviews = [...staticOnes, ...fromDb].slice(0, 6);

  // Abhi koi review nahi: poora section chhupa rehta hai, par feedback ka link phir bhi dikhta hai.
  if (reviews.length === 0) {
    return (
      <section className="border-t border-line bg-surface py-10">
        <Container>
          <p className="text-center text-sm text-fg-dim">
            Worked with me?{" "}
            <Link
              href="/feedback"
              className="font-semibold text-fg underline-offset-4 transition-opacity hover:underline"
            >
              Share your feedback →
            </Link>
          </p>
        </Container>
      </section>
    );
  }

  return (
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
        <div className="snap-row grid gap-4 lg:grid-cols-3">
          {reviews.map((t, i) => (
            <Reveal key={`${t.name}-${i}`} delay={i * 0.08} className="h-full">
              <Card className="flex flex-col">
                <Stars rating={t.rating} />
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
        <Reveal className="mt-10 text-center">
          <p className="text-sm text-fg-dim">
            Worked with me?{" "}
            <Link
              href="/feedback"
              className="font-semibold text-fg underline-offset-4 transition-opacity hover:underline"
            >
              Share your feedback →
            </Link>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}