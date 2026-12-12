import fs from "node:fs";
import path from "node:path";

// Real project screenshots (phone + laptop view). Files yaha rakho:
//   public/images/shots/<slug>-mobile.webp   (390x844 viewport, 2x => 780x1688)
//   public/images/shots/<slug>-desktop.webp  (1280x800)
// File maujood ho to site apne aap use karti hai; na ho to purana logo-fallback chalta hai.
// Capture karne ka script: scripts/capture-shots.mjs
export type ShotKind = "mobile" | "desktop";

export const SHOWCASE = [
  { slug: "dseu-portal", name: "DSEU Campus Portal", category: "Portal" },
  { slug: "rc-innovation-club", name: "RC Innovation Club", category: "Club Website" },
  { slug: "apex-insights", name: "Apex Insights", category: "Platform" },
  { slug: "op-kids-institute", name: "OP Kids & OP Institute", category: "Client Website" },
] as const;

export function getShot(slug: string, kind: ShotKind): string | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const rel = `/images/shots/${slug}-${kind}.webp`;
  return fs.existsSync(path.join(process.cwd(), "public", rel)) ? rel : null;
}