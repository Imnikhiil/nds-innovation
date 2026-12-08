import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Search engines ko batata hai: poori site crawl karo, sirf /admin chhod do.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin"] }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}