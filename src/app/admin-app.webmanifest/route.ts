import { SITE } from "@/lib/site";

// Admin app ka alag manifest: phone par "NDS Admin" naam se install hota hai, seedha /admin khulta hai.
// (Public site ka manifest /manifest.webmanifest alag rehta hai.) Isme koi private data nahi hai.
export function GET() {
  const manifest = {
    id: "/admin",
    name: "NDS Admin",
    short_name: "NDS Admin",
    description: "Leads, reviews and subscribers for NDS Innovation.",
    lang: "en",
    start_url: "/admin?source=pwa",
    scope: "/admin",
    display: "standalone",
    display_override: ["standalone", "minimal-ui"],
    orientation: "portrait",
    background_color: SITE.themeColor,
    theme_color: SITE.themeColor,
    categories: ["business", "productivity"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    // Icon ko long-press karne par shortcuts (Android)
    shortcuts: [
      { name: "Leads", url: "/admin?source=shortcut", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Reviews", url: "/admin/testimonials?source=shortcut", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Subscribers", url: "/admin/subscribers?source=shortcut", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  };
  return new Response(JSON.stringify(manifest), {
    headers: {
      "Content-Type": "application/manifest+json",
      "Cache-Control": "public, max-age=3600",
    },
  });
}