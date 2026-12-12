import { createHmac, timingSafeEqual } from "node:crypto";

// Checklist download ke liye chhota signed token: "<expiry-unix>.<signature>".
// Email dene ke baad server action token deti hai; /download/checklist usse verify karta hai.
// Secret: LEAD_HASH_SALT (Vercel env mein 32+ random characters). Production mein ye na ho to
// token banta/chalta hi nahi (fail-closed) — repo ki default value public hoti, to koi bhi nakli link bana leta.
function secret(): string | null {
  const s = process.env.LEAD_HASH_SALT;
  if (s && s.length >= 16) return s;
  return process.env.NODE_ENV === "production" ? null : "nds-innovation-dev-only";
}

const sign = (exp: string, key: string) => createHmac("sha256", key).update(`checklist:${exp}`).digest("base64url");

export function makeDownloadToken(ttlSeconds = 60 * 60 * 24): string {
  const key = secret();
  if (!key) throw new Error("LEAD_HASH_SALT missing or too short");
  const exp = String(Math.floor(Date.now() / 1000) + ttlSeconds);
  return `${exp}.${sign(exp, key)}`;
}

export function verifyDownloadToken(token: string | null): boolean {
  const key = secret();
  if (!key || !token) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || !/^\d+$/.test(exp)) return false;
  if (Number(exp) < Math.floor(Date.now() / 1000)) return false;
  const expected = Buffer.from(sign(exp, key));
  const given = Buffer.from(sig);
  return expected.length === given.length && timingSafeEqual(expected, given);
}