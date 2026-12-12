import { SITE } from "@/lib/site";

// Structured data (JSON-LD): Google ko batata hai ki ye business kaun hai, kahan hai, kaise contact karein.
// Blog posts apna Article schema khud render karti hain (blog/[slug]/page.tsx).
export function siteSchema() {
  const id = `${SITE.url}/#business`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": id,
      name: SITE.name,
      alternateName: "Nikhil Digital Solution",
      url: SITE.url,
      logo: `${SITE.url}/images/nds-logo-square.png`,
      image: `${SITE.url}/images/og-share.png`,
      description: SITE.description,
      telephone: SITE.phone,
      email: SITE.email,
      founder: { "@type": "Person", name: SITE.founder },
      address: { "@type": "PostalAddress", addressLocality: "Delhi", addressCountry: "IN" },
      areaServed: { "@type": "Country", name: "India" },
      sameAs: [SITE.instagram],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE.name,
      url: SITE.url,
      inLanguage: "en-IN",
      publisher: { "@id": id },
    },
  ];
}

export default function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // "<" escape: JSON ke andar </script> se bachne ke liye
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}