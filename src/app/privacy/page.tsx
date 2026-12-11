import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How NDS Innovation handles your information when you use this website or contact us.",
  alternates: { canonical: "/privacy" },
};

// DRAFT: launch se pehle ek baar khud padh lo aur Phase 4 ke baad (jab form DB mein save hone lage) update karna.
const UPDATED = "December 2026";

export default function Page() {
  return (
    <>
      <PageHero label="Legal" title="Privacy Policy" subtitle={`Last updated: ${UPDATED}`} />
      <section className="section-y">
        <Container className="max-w-3xl space-y-10">
          <p className="text-fg-dim">
            This policy explains what information {SITE.name} collects through this website and how it is used.
          </p>

          <section>
            <h2 className="font-display text-xl font-bold">What we collect</h2>
            <p className="mt-3 text-fg-dim">When you use the contact form or the price calculator&apos;s save-quote option, we receive and store the details you type in: name, email, phone (optional), service needed, budget, your message and, for quotes, the options you selected. If you leave feedback, we store your name, role, review and rating (and your email, if you give it, which is never shown publicly). If you request the free checklist, we store your email address and may send occasional web tips. We also store a one-way hashed version of your IP address, only to limit spam. If you choose to message us on WhatsApp instead, that conversation is governed by WhatsApp&apos;s own policy.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold">How we use it</h2>
            <p className="mt-3 text-fg-dim">Only to reply to your enquiry, prepare a quote, and deliver the work you ask for. We do not sell your information or use it for unrelated marketing. Enquiries are kept in our database so we can follow up; ask us anytime and we will delete yours.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold">Analytics and cookies</h2>
            <p className="mt-3 text-fg-dim">We may use privacy-friendly analytics (such as Vercel Analytics or Google Analytics) to understand which pages are useful. These may set cookies or collect anonymous usage data.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold">Third-party services</h2>
            <p className="mt-3 text-fg-dim">We use Supabase (database), Resend (email notifications), Cloudflare Turnstile (spam protection) and Vercel (hosting and analytics) to run this site. Links to WhatsApp, Instagram and client project sites are governed by those services&apos; own policies.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold">Your choices</h2>
            <p className="mt-3 text-fg-dim">You can ask us to correct or delete the information you shared by contacting us using the details below.</p>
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