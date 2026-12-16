// Single source of truth: naam, contact, links, navigation.
// Domain sirf .env.local / Vercel env (NEXT_PUBLIC_SITE_URL) se aata hai.

// Preview (WhatsApp/LinkedIn/X) ke liye absolute https URL zaroori hai.
// Pehle NEXT_PUBLIC_SITE_URL, na ho to Vercel ka production domain, phir deployment URL, last mein localhost.
function resolveSiteUrl() {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") ||
    "http://localhost:3000";
  const withProtocol = /^https?:\/\//.test(raw) ? raw : `https://${raw}`;
  return withProtocol.replace(/\/$/, "");
}

export const SITE = {
  name: "NDS Innovation",
  tagline: "Freelance Web Developer",
  description:
    "Freelance websites, PWA apps & e-commerce by Nikhil. Business from ₹7,999 · Students from ₹1,999. Free consultation on WhatsApp.",
  url: resolveSiteUrl(),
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