// Single source of truth: naam, contact, links, navigation.
// Domain sirf .env.local / Vercel env (NEXT_PUBLIC_SITE_URL) se aata hai.

export const SITE = {
  name: "NDS Innovation",
  tagline: "Freelance Web Developer",
  description:
    "Freelance websites, PWA apps & e-commerce by Nikhil. Business from ₹18,999 · Students from ₹3,499. Free consultation on WhatsApp.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  founder: "Nikhil",
  // TODO: domain milne ke baad hello@yourdomain.com se replace karna
  email: "ndsinnovationn@gmail.com",
  phone: "+91 93106 44433",
  whatsapp: "919310644433",
  instagram: "https://www.instagram.com/ndsinnovation",
  themeColor: "#14120B",
} as const;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/portfolio", label: "Work" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export const DEFAULT_WA_TEXT = "Hi Nikhil! I want to discuss a project.";

export function waLink(text: string = DEFAULT_WA_TEXT) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}