import Image from "next/image";
import Link from "next/link";
import { NAV, SITE, waLink } from "@/lib/site";
import Container from "./Container";

// Cache Components mode mein new Date() seedha render ke dauran nahi chal sakta.
// "use cache" se saal build time pe fix ho jata hai (naye deploy pe update).
async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getYear();

  return (
    <footer className="border-t border-line bg-surface">
      <Container className="pb-28 pt-12 sm:pb-12">
        <div className="grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/images/nds-logo.png"
                alt=""
                width={55}
                height={36}
                className="h-9 w-auto"
              />
              <span className="font-display text-[1rem] font-bold">{SITE.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-fg-dim">
              Freelance websites &amp; apps by {SITE.founder}. You talk to me directly — no agency
              in between.
            </p>
            <div className="mt-5 flex gap-3 text-sm">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-line px-3 py-1.5 text-fg-dim transition-colors hover:border-line-strong hover:text-fg"
              >
                Instagram
              </a>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-line px-3 py-1.5 text-fg-dim transition-colors hover:border-line-strong hover:text-fg"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-fg-faint">
              Quick Links
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-sm sm:block sm:space-y-2.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-block py-1.5 text-fg-dim transition-colors hover:text-fg sm:py-0">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-fg-faint">
              Contact
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-fg-dim transition-colors hover:text-fg"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="text-fg-dim transition-colors hover:text-fg"
                >
                  {SITE.phone}
                </a>
              </li>
              <li className="text-fg-faint">Delhi, India</li>
              <li>
                <Link href="/feedback" className="text-fg-dim transition-colors hover:text-fg">
                  Share your feedback →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-fg-faint sm:flex-row sm:justify-between">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p className="flex gap-4">
            <Link href="/privacy" className="hover:text-fg">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-fg">
              Terms
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}