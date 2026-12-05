import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { NAV, SITE } from "@/lib/site";

// Domain sirf NEXT_PUBLIC_SITE_URL se aata hai. Blog posts apne aap judti hain.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...NAV.map((n) => n.href), "/privacy", "/terms"];

  const staticEntries: MetadataRoute.Sitemap = pages.map((href) => ({
    url: `${SITE.url}${href === "/" ? "" : href}`,
    changeFrequency: "monthly",
    priority: href === "/" ? 1 : href === "/blog" ? 0.7 : 0.8,
  }));

  const postEntries: MetadataRoute.Sitemap = getAllPosts().map((p) => ({
    url: `${SITE.url}/blog/${p.slug}`,
    lastModified: new Date(`${p.date}T00:00:00Z`),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticEntries, ...postEntries];
}