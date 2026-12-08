import type { Metadata } from "next";
import Button from "@/components/Button";
import Container from "@/components/Container";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="section-y">
      <Container className="text-center">
        <p className="font-display text-7xl font-extrabold text-fg-faint sm:text-8xl">404</p>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-fg-dim">
          The link may be wrong, or the page may have been removed. Try again from the home page.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/">Back to Home</Button>
          <Button href={waLink()} variant="outline">
            Message on WhatsApp
          </Button>
        </div>
      </Container>
    </section>
  );
}