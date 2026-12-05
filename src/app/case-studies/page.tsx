import type { Metadata } from "next";
import Button from "@/components/Button";
import CaseStudyTabs from "@/components/CaseStudyTabs";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { CASE_STUDIES } from "@/lib/case-studies";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Case Studies",
  description: `${SITE.name} case studies: problem, solution, features and tech stack for the DSEU campus portal, RC Innovation Club, Apex Insights and more.`,
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        label="Deep Dives"
        title={
          <>
            Project <span className="gradient-text">Case Studies</span>
          </>
        }
        subtitle="Real work broken down — problem, solution, features, tech stack & live links."
      />

      <section className="section-y">
        <Container>
          <CaseStudyTabs studies={CASE_STUDIES} />
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <Reveal>
            <div className="rounded-3xl border border-line-strong bg-card px-6 py-12 text-center shadow-card sm:px-12">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Want something like this?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-fg-dim">
                Let&apos;s discuss your project — free consultation, no pressure.
              </p>
              <div className="mt-8">
                <Button href="/contact">Start Your Project →</Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}