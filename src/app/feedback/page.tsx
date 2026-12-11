import type { Metadata } from "next";
import Card from "@/components/Card";
import Container from "@/components/Container";
import FeedbackForm from "@/components/FeedbackForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { SITE } from "@/lib/site";

// Ye page sirf clients ko link bhejne ke liye hai — Google mein index nahi hoga, sitemap/nav mein bhi nahi.
export const metadata: Metadata = {
  title: "Share Your Feedback",
  description: `Worked with ${SITE.name}? Share your experience in 1 minute.`,
  alternates: { canonical: "/feedback" },
  robots: { index: false, follow: false },
};

export default function FeedbackPage() {
  return (
    <>
      <PageHero
        label="Feedback"
        title={
          <>
            How Was <span className="gradient-text">Working With Me?</span>
          </>
        }
        subtitle="Takes about a minute. Your honest words help the next client decide — and help me improve."
      />

      <section className="section-y">
        <Container className="max-w-2xl">
          <Reveal>
            <Card className="h-auto!">
              <FeedbackForm />
            </Card>
          </Reveal>
        </Container>
      </section>
    </>
  );
}