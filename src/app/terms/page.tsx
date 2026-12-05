import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms for using the NDS Innovation website and hiring NDS Innovation for web development work.",
  alternates: { canonical: "/terms" },
};

// DRAFT: launch se pehle ek baar khud padh lo aur Phase 4 ke baad (jab form DB mein save hone lage) update karna.
const UPDATED = "December 2026";

export default function Page() {
  return (
    <>
      <PageHero label="Legal" title="Terms of Service" subtitle={`Last updated: ${UPDATED}`} />
      <section className="section-y">
        <Container className="max-w-3xl space-y-10">
          <p className="text-fg-dim">
            By using this website or hiring {SITE.name}, you agree to these terms.
          </p>

          <section>
            <h2 className="font-display text-xl font-bold">Using this website</h2>
            <p className="mt-3 text-fg-dim">The content here is for general information about our services. Prices shown are starting prices and the final quote depends on the scope you confirm with us.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold">Projects and payments</h2>
            <p className="mt-3 text-fg-dim">Scope, price, timeline and revision rounds are agreed with you in writing (WhatsApp or email) before work starts. Payment terms are agreed per project.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold">Ownership</h2>
            <p className="mt-3 text-fg-dim">After full payment you receive the final deliverables for your project. We may show completed work in our portfolio unless you ask us not to.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold">Your responsibilities</h2>
            <p className="mt-3 text-fg-dim">You are responsible for providing accurate content and having the rights to any text, images or logos you give us.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold">Liability</h2>
            <p className="mt-3 text-fg-dim">We work carefully but cannot guarantee uninterrupted third-party services (hosting, domains, payment gateways). Our liability is limited to the amount paid for the affected project.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold">Changes</h2>
            <p className="mt-3 text-fg-dim">We may update these terms from time to time; the date at the top shows the latest version.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold">Contact</h2>
            <p className="mt-3 text-fg-dim">
              Questions? Email <a href={`mailto:${SITE.email}`} className="underline underline-offset-2 hover:text-fg">{SITE.email}</a> or WhatsApp {SITE.phone}.
            </p>
          </section>
        </Container>
      </section>
    </>
  );
}