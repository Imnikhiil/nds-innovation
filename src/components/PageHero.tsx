import type { ReactNode } from "react";
import Container from "./Container";
import Reveal from "./Reveal";

type Props = {
  label: string;
  title: ReactNode;
  subtitle?: string;
};

// Andar ke pages (About, Services, Contact...) ka common top section.
export default function PageHero({ label, title, subtitle }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(255,255,255,0.07),transparent)]"
      />
      <Container className="relative py-14 text-center sm:py-20">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-widest text-fg-faint">
            {label}
          </span>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mx-auto mt-5 max-w-2xl text-fg-dim sm:text-lg">{subtitle}</p>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}