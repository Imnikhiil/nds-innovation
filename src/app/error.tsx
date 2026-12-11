"use client";

import { useEffect } from "react";
import Button from "@/components/Button";
import Container from "@/components/Container";
import { waLink } from "@/lib/site";

// If a page crashes, show this instead of a blank screen.
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="section-y">
      <Container className="text-center">
        <p className="font-display text-7xl font-extrabold text-fg-faint sm:text-8xl">Oops</p>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Something went wrong
        </h1>
        <p className="mx-auto mt-4 max-w-md text-fg-dim">
          The page couldn&apos;t load. Please try again — if it keeps happening, message me on
          WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="btn-fx relative inline-flex items-center justify-center rounded-xl bg-accent-btn px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-btn-hover active:scale-[0.98]"
          >
            Try again
          </button>
          <Button href="/" variant="outline">
            Back to Home
          </Button>
          <Button href={waLink()} variant="outline">
            Message on WhatsApp
          </Button>
        </div>
        {error.digest ? (
          <p className="mt-6 text-xs text-fg-faint">Error ID: {error.digest}</p>
        ) : null}
      </Container>
    </section>
  );
}