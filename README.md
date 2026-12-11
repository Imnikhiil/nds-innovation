# NDS Innovation — website

Freelance web developer site (Next.js App Router + Tailwind v4 + Supabase). Content lives in one place:
`src/lib/content.ts` (services, projects, testimonials), `src/lib/pricing.ts` (packages), `src/lib/site.ts`
(name, phone, email, navigation). Blog posts live in `content/blog/*.mdx` — a new `.mdx` file = a new post (the share image is generated automatically).

## Local setup

```bash
npm install
# create a .env.local file (keys are in the table below)
npm run dev                  # http://localhost:3000
```

Production check: `npm run lint && npx tsc --noEmit && npm run build`
(Windows: `.\check-project.ps1 -Build` — also verifies files and env keys.)

## Environment variables (.env.local / Vercel → Settings → Environment Variables)

| Key | Required? | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | Final domain, e.g. `https://yourdomain.com` (no trailing slash). Used for sitemap, canonical URLs, OG tags and JSON-LD |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase connection (admin login) |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Used to save and read leads, testimonials and subscribers. **Secret** — never put it in client code |
| `ADMIN_EMAIL` | Yes | Only the Supabase user with this email can open `/admin` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Yes | Spam protection. In production, forms are **blocked** if the secret is empty |
| `LEAD_HASH_SALT` | **Yes (in production)** | A long random string (32+ characters). Used to hash IPs for rate limiting and to sign the free-checklist download links. If left empty, a default value from the repo is used, and that value is public |
| `RESEND_API_KEY`, `LEADS_TO_EMAIL`, `RESEND_FROM` | Optional | Email alerts for new leads and new feedback. The `RESEND_FROM` domain must be verified in Resend |
| `NEXT_PUBLIC_BOOKING_URL` | Optional | Cal.com / Calendly link. If set, a "Book a free call" button is shown; otherwise it is hidden |

## Supabase setup

1. Supabase → SQL Editor → paste `supabase/schema.sql` and Run (creates leads, testimonials and subscribers in one go).
   If the tables already exist, the script only adds the new columns and tables and leaves existing data untouched.
   Running it again is safe.
2. Authentication → Users → create your admin user (email = `ADMIN_EMAIL`).
3. Authentication → URL Configuration → add the live domain to Site URL / Redirect URLs.

## Pages & features

| Feature | Where | Notes |
|---|---|---|
| Client feedback form | `/feedback` | Meant only for sending to clients (not in the nav or sitemap, `noindex`). Reviews are always saved as **pending**; approve them in `/admin/testimonials`. An email alert is sent if Resend is configured |
| Testimonials (public) | Home page | Verified entries from `content.ts` plus reviews approved in admin, shown with star ratings |
| Portfolio device preview | `/portfolio` | "Preview" on a project card opens a laptop / phone frame. See the screenshots section below |
| Animated counters | Home hero + About | `src/components/CountUp.tsx`. Works automatically with `STATS` in `content.ts` |
| Page transitions | Whole site | `src/app/template.tsx` + `src/app/transitions.css` (React `<ViewTransition>`) |
| Free checklist (email capture) | Home page + end of every blog post | Email → `subscribers` table → signed link → PDF download |
| Admin | `/admin` | Tabs: Leads, Testimonials, Subscribers |

## Portfolio screenshots (for Preview)

Put files in `public/images/projects/screens/`, named `<project-slug>-desktop.webp` and `<project-slug>-mobile.webp`
(`.png` / `.jpg` also work). As soon as a file exists, the Preview button appears on that project automatically — no code changes needed.
Restart the dev server after adding files.

Slugs: `dseu-portal`, `rc-innovation-club`, `apex-insights`, `op-kids-institute`, `nds-innovation`, `restaurant-app`.

In Chrome: F12 → Ctrl+Shift+M → set width to 1440 for laptop, or iPhone 12 Pro (390×844) for phone → Ctrl+Shift+P →
"Capture full size screenshot". Hide the preloader / popups before capturing.

## Free checklist (PDF)

- The PDF is `content/downloads/website-launch-checklist.pdf`. It is deliberately **not** in `public/`, otherwise anyone could download it from a direct link.
- It is served only from `/download/checklist?t=<token>`. The server issues the token after an email is submitted, and it is valid for 24 hours
  (`src/lib/download-token.ts`, signed with `LEAD_HASH_SALT`).
- To change the PDF, replace the file keeping the same name. `outputFileTracingIncludes` in `next.config.ts` bundles it with the function on Vercel.
- New subscribers appear in `/admin/subscribers` (with a copy-all-emails box).

## Spam protection (all forms)

Contact form, quote, feedback and checklist all use Cloudflare Turnstile + a hidden honeypot + an IP-hash rate limit
(leads: 5/hour, feedback: 3/hour, checklist: 5/hour). In production, forms are **blocked** if the Turnstile secret is empty.

## Domain launch checklist

- [ ] Add the domain in Vercel and update `NEXT_PUBLIC_SITE_URL`; set up the www ↔ non-www redirect
- [ ] Add the domain to the Turnstile widget
- [ ] Update Supabase Auth URL configuration
- [ ] Verify the domain in Resend; update `RESEND_FROM` and the email in `src/lib/site.ts`
- [ ] Vercel → Analytics → Enable
- [ ] Verify the domain in Google Search Console and submit `/sitemap.xml`
- [ ] Set `LEAD_HASH_SALT` in Vercel env (long and random)
- [ ] Run `supabase/schema.sql` in Supabase (leads, testimonials with rating/email columns, subscribers)
- [ ] Send a test review on `/feedback` → it shows in `/admin/testimonials` → approve it and check the home page
- [ ] Enter an email in the home-page checklist form → PDF downloads → email shows in `/admin/subscribers` (test on Vercel too: the PDF must be bundled with the function)
- [ ] Portfolio screenshots are in `public/images/projects/screens/` and Preview works
- [ ] After deploying (`NEXT_PUBLIC_*` values are baked in at build time — **redeploy** after changing env vars):
      `node scripts/smoke-test.mjs https://yourdomain.com` — checks pages, SEO tags, sitemap, icons, share images, headers and redirects
- [ ] Fill in a real contact form from your phone: a row should appear in Supabase, the email alert should arrive, and the lead should show in `/admin`

## Notes

- The Next.js block in `AGENTS.md` is written by `next dev` automatically — do not delete it.
- `results: []` is empty in case studies. Once you have real numbers (users, load time, leads), fill them in
  `src/lib/case-studies.ts` — the section only appears when the array is not empty.
- Testimonials: entries with `verified: false` stay hidden on the site. Set it to `true` only after the client's written permission.
- Reviews from the feedback form never appear on the site until you approve them. The form includes a permission checkbox, but still keep a screenshot / WhatsApp proof of permission.
- The testimonials table holds a private `email` and `ip_hash`. Public (anon) access to the table has been removed; only the server (service role) can read it. If you create a new table, enable RLS and run `revoke all ... from anon, authenticated`.