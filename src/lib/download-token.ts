import { createHmac, timingSafeEqual } from "node:crypto";

// Checklist download ke liye chhota signed token: "<expiry-unix>.<signature>".
// Email dene ke baad server action token deti hai; /download/checklist usse verify karta hai.
// Secret: LEAD_HASH_SALT (Vercel env mein ek random string rakho — README mein likha hai).
const secret = () => process.env.LEAD_HASH_SALT || "nds-innovation";
const sign = (exp: string) => createHmac("sha256", secret()).update(`checklist:${exp}`).digest("base64url");

export function makeDownloadToken(ttlSeconds = 60 * 60 * 24): string {
  const exp = String(Math.floor(Date.now() / 1000) + ttlSeconds);
  return `${exp}.${sign(exp)}`;
}

export function verifyDownloadToken(token: string | null): boolean {
  if (!token) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || !/^\d+$/.test(exp)) return false;
  if (Number(exp) < Math.floor(Date.now() / 1000)) return false;
  const expected = Buffer.from(sign(exp));
  const given = Buffer.from(sig);
  return expected.length === given.length && timingSafeEqual(expected, given);
}