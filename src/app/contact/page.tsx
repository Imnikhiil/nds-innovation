import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/components/Card";
import Container from "@/components/Container";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { REGULAR_PACKAGES, STUDENT_PACKAGES } from "@/lib/packages";
import { SITE, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Talk to ${SITE.name} — free consultation, reply within 24 hours on WhatsApp or email. Delhi, India.`,
  alternates: { canonical: "/contact" },
};

const instagramHandle = SITE.instagram.split("/").filter(Boolean).pop();

const DETAILS = [
  { icon: "mail", label: "Email Me", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: "phone", label: "Call Me", value: SITE.phone, href: `tel:+${SITE.whatsapp}` },
  { icon: "message", label: "WhatsApp", value: SITE.phone, href: waLink() },
  { icon: "instagram", label: "Instagram", value: `@${instagramHandle}`, href: SITE.instagram },
  { icon: "pin", label: "Based In", value: "Delhi, India — remote clients welcome", href: null },
  { icon: "clock", label: "Available", value: "Mon – Sat: 10:00 AM – 7:00 PM IST", href: null },
] as const;

function PackageList({ title, items }: { title: string; items: readonly { name: string; price: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-fg">{title}</h3>
      <ul className="mt-3 divide-y divide-line text-sm">
        {items.map((p) => (
          <li key={p.name} className="flex items-center justify-between gap-4 py-2">
            <span className="text-fg-dim">{p.name}</span>
            <span className="font-semibold">{p.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Get In Touch"
        title={
          <>
            Let&apos;s Talk <span className="gradient-text">About Your Project</span>
          </>
        }
        subtitle="Send a message — I usually reply within 24 hours on WhatsApp or email."
      />

      <section className="section-y">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
            <Reveal className="space-y-6">
              <Card className="h-auto!">
                <h2 className="font-display text-xl font-bold">Let&apos;s Talk</h2>
                <p className="mt-2 text-sm text-fg-dim">
                  Tell me about your project and I&apos;ll get back to you with the best approach.
                  Free consultation, no obligation.
                </p>
                <ul className="mt-6 space-y-4">
                  {DETAILS.map((d) => (
                    <li key={d.label} className="flex items-start gap-3">
                      <Icon name={d.icon} tile small />
                      <div className="min-w-0">
                        <div className="text-xs text-fg-faint">{d.label}</div>
                        {d.href ? (
                          <a
                            href={d.href}
                            target={d.href.startsWith("http") ? "_blank" : undefined}
                            rel={d.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="break-words text-sm font-medium transition-opacity hover:opacity-70"
                          >
                            {d.value}
                          </a>
                        ) : (
                          <div className="text-sm font-medium">{d.value}</div>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="h-auto!">
                <h2 className="font-display text-lg font-bold">Quick package guide</h2>
                <div className="mt-5 grid gap-6 sm:grid-cols-2">
                  <PackageList title="Regular" items={REGULAR_PACKAGES} />
                  <PackageList title="Students" items={STUDENT_PACKAGES} />
                </div>
                <p className="mt-5 text-sm">
                  <Link href="/pricing#students" className="font-semibold hover:opacity-70">
                    Full student pricing →
                  </Link>{" "}
                  <span className="text-fg-faint">·</span>{" "}
                  <Link href="/pricing" className="font-semibold hover:opacity-70">
                    Regular packages →
                  </Link>
                </p>
              </Card>
            </Reveal>

            <Reveal delay={0.1} className="order-first lg:order-none">
              <Card>
                <h2 className="font-display text-xl font-bold">Send Me a Message</h2>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </Card>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}