import type { NextConfig } from "next";

// Basic security headers. CSP jaan-boojh kar nahi lagaya: Turnstile + Next ki inline scripts ke saath
// galat CSP form aur site dono tod sakta hai. Zaroorat ho to pehle Report-Only mein try karenge.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // Checklist PDF content/downloads/ mein hai (public/ mein nahi) — Vercel function ke saath bundle ho
  outputFileTracingIncludes: { "/download/checklist": ["./content/downloads/**/*"] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;