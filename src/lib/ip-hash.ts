import { createHash } from "node:crypto";

// IP ko hash karta hai (rate limiting / login lockout ke liye). Raw IP kabhi save nahi hota.
// Production mein LEAD_HASH_SALT (16+ chars) zaroori hai; na ho to null (caller fail-closed karta hai),
// kyunki repo ki default value public hoti hai. Dev mein local fallback chalta hai.
function salt(): string | null {
  const s = process.env.LEAD_HASH_SALT;
  if (s && s.length >= 16) return s;
  return process.env.NODE_ENV === "production" ? null : "nds-innovation-dev-only";
}

export function hashIp(ip: string): string | null {
  const key = salt();
  if (!key) return null;
  return createHash("sha256").update(ip + key).digest("hex").slice(0, 32);
}