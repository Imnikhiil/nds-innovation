# NDS Innovation — website

Freelance web developer site (Next.js App Router + Tailwind v4 + Supabase). Content ek jagah hai:
`src/lib/content.ts` (services, projects, testimonials), `src/lib/pricing.ts` (packages), `src/lib/site.ts`
(naam, phone, email, nav). Blog posts `content/blog/*.mdx` mein — naya `.mdx` = naya post (share image apne aap banti hai).

## Local setup

```bash
npm install
# .env.local file banao (keys neeche table mein)
npm run dev                  # http://localhost:3000
```

Production check: `npm run lint && npx tsc --noEmit && npm run build`
(Windows: `.\check-project.ps1 -Build` — files + env keys bhi verify karta hai.)

## Environment variables (.env.local / Vercel → Settings → Environment Variables)

| Key | Zaroori? | Kaam |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Haan | Final domain, e.g. `https://yourdomain.com` (bina trailing slash). Sitemap, canonical, OG, JSON-LD sab isi se |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Haan | Supabase connection (admin login + testimonials) |
| `SUPABASE_SERVICE_ROLE_KEY` | Haan | Leads save karne ke liye. **Secret** — kabhi client code mein mat daalna |
| `ADMIN_EMAIL` | Haan | Sirf isi email ka Supabase user `/admin` dekh sakta hai |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Haan | Spam protection. Production mein secret khali ho to forms **block** ho jaate hain |
| `RESEND_API_KEY`, `LEADS_TO_EMAIL`, `RESEND_FROM` | Optional | Naye lead par email alert. `RESEND_FROM` ke liye domain Resend mein verify hona chahiye |
| `LEAD_HASH_SALT` | Optional | IP hash ka salt (rate limit). Random string rakho |
| `NEXT_PUBLIC_BOOKING_URL` | Optional | Cal.com/Calendly link. Set karoge to "Book a free call" button dikhega, warna nahi |

## Supabase setup

1. Supabase → SQL Editor → `supabase/schema.sql` paste karke Run.
2. Authentication → Users → apna admin user banao (email = `ADMIN_EMAIL`).
3. Authentication → URL Configuration → Site URL / Redirect URLs mein live domain daalo.

## Domain launch checklist

- [ ] Vercel mein domain add + `NEXT_PUBLIC_SITE_URL` update, www ↔ non-www redirect
- [ ] Turnstile widget mein domain add
- [ ] Supabase Auth URL configuration update
- [ ] Resend domain verify, `RESEND_FROM` + `src/lib/site.ts` ka email update
- [ ] Vercel → Analytics → Enable
- [ ] Google Search Console mein domain verify + `/sitemap.xml` submit
- [ ] Deploy ke baad (`NEXT_PUBLIC_*` build-time par bakte hain — env badalne ke baad **redeploy** zaroori):
      `node scripts/smoke-test.mjs https://yourdomain.com` — pages, SEO tags, sitemap, icons, share images, headers, redirects check karta hai
- [ ] Phone se ek asli contact form bharo: Supabase mein row, email alert, aur `/admin` mein lead dikhni chahiye

## Notes

- `AGENTS.md` ka Next.js block `next dev` apne aap likhta hai — hata mat dena.
- Case studies mein `results: []` khali hai. Real numbers (users, load time, leads) milte hi
  `src/lib/case-studies.ts` mein bharo — section tabhi dikhta hai jab array khali na ho.
- Testimonials: `verified: false` wale site par chhupe rehte hain. Client ki written permission ke baad hi `true` karo.