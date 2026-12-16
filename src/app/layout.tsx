import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import CardEffects from "@/components/CardEffects";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd, { siteSchema } from "@/components/JsonLd";
import MobileCtaBar from "@/components/MobileCtaBar";
import Preloader from "@/components/Preloader";
import { PublicOnly, SiteMain } from "@/components/PublicChrome";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollTop from "@/components/ScrollTop";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { SITE } from "@/lib/site";
import "./globals.css";
import "./transitions.css";

// Self-hosted by Next automatically — no render-blocking Google Fonts request.
// Jakarta variable font hai, isliye 9 weights alag download nahi hote.
// Headings, numbers, prices — sab isi ek font mein (pehle Syne tha: bahut wide/heavy lagta tha).
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  authors: [{ name: `${SITE.founder} — ${SITE.name}` }],
  alternates: { canonical: "./" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_IN",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    url: "/",
    images: [
      {
        url: "/images/og-share.png?v=2",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `${SITE.name} — ${SITE.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: ["/images/og-share.png?v=2"],
  },
};

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
      <body className="bg-base font-sans text-fg antialiased">
        {/* Preloader pehle dekha ho to paint se pehle hi chhupa do (flash nahi hoga) */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('nds-preloaded'))document.documentElement.classList.add('pl-skip')}catch(e){}",
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-base"
        >
          Skip to content
        </a>
        <PublicOnly>
          <Preloader />
          <ScrollProgress />
          <Header />
        </PublicOnly>
        <SiteMain>{children}</SiteMain>
        <PublicOnly>
          <Footer />
          <WhatsAppFloat />
          <MobileCtaBar />
          <ScrollTop />
          <CardEffects />
        </PublicOnly>
        <JsonLd data={siteSchema()} />
        <Analytics />
      </body>
    </html>
  );
}