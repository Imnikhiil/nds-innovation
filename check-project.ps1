# NDS Innovation - final project check
# Chalane ka tareeka: project root (jaha package.json hai) me PowerShell kholo, phir:
#   .\check-project.ps1            -> sirf check
#   .\check-project.ps1 -Fix       -> stray files bhi delete kar dega
#   .\check-project.ps1 -Build     -> check ke baad lint + typecheck + build bhi chalayega
param([switch]$Fix, [switch]$Build)

if (-not (Test-Path "package.json")) {
  Write-Host "ERROR: package.json nahi mila. Project root folder me script chalao." -ForegroundColor Red
  exit 1
}

$script:missing = 0
$script:stray = 0

function Section($t) { Write-Host ""; Write-Host "== $t ==" -ForegroundColor Cyan }
function Need($p) {
  if (Test-Path -LiteralPath $p) { Write-Host "  OK       $p" -ForegroundColor Green }
  else { Write-Host "  MISSING  $p" -ForegroundColor Red; $script:missing++ }
}

Section "Config + content"
@(
  "package.json", "next.config.ts", "tsconfig.json", "eslint.config.mjs", ".env.local",
  "supabase/schema.sql"
) | ForEach-Object { Need $_ }

Section "App routes (src/app)"
@(
  "src/app/layout.tsx", "src/app/page.tsx", "src/app/template.tsx", "src/app/globals.css",
  "src/app/not-found.tsx", "src/app/sitemap.ts", "src/app/rss.xml/route.ts",
  "src/app/about/page.tsx", "src/app/services/page.tsx", "src/app/pricing/page.tsx",
  "src/app/portfolio/page.tsx", "src/app/case-studies/page.tsx", "src/app/contact/page.tsx",
  "src/app/blog/page.tsx", "src/app/blog/[slug]/page.tsx",
  "src/app/privacy/page.tsx", "src/app/terms/page.tsx",
  "src/app/actions/lead.ts",
  "src/app/admin/layout.tsx", "src/app/admin/page.tsx", "src/app/admin/actions.ts",
  "src/app/admin/login/page.tsx", "src/app/admin/testimonials/page.tsx",
  "src/proxy.ts"
) | ForEach-Object { Need $_ }

Section "Components (src/components)"
@(
  "AdminLoginForm", "AdminNav", "Button", "CalculatorToggle", "Card", "CardEffects",
  "CaseStudyTabs", "CompareSlider", "ContactForm", "Container", "Faq", "Footer", "Header",
  "HeroBackdrop", "HeroMockup", "HeroParticles", "PageHero", "PlanCard", "PostCard",
  "Preloader", "PriceCalculator", "ProcessTimeline", "ProjectGrid", "QuoteLeadForm", "Reveal",
  "ScrollProgress", "ScrollTop", "SectionHeader", "TechMarquee", "TestimonialsSection",
  "TurnstileWidget", "TypingText", "WhatsAppFloat", "WorkMarquee", "mdx"
) | ForEach-Object { Need "src/components/$_.tsx" }

Section "Lib (src/lib)"
@(
  "admin-auth.ts", "blog.ts", "case-studies.ts", "content.ts", "email.ts", "packages.ts",
  "pricing.ts", "site.ts", "testimonials.ts", "turnstile.ts", "useHash.ts",
  "supabase/admin.ts", "supabase/server.ts"
) | ForEach-Object { Need "src/lib/$_" }

Section "Blog posts (content/blog)"
@(
  "free-tools-for-student-developers", "freelancer-vs-agency", "how-to-price-freelance-projects",
  "mobile-first-design", "pwa-vs-native-app", "seo-basics-for-business", "student-portfolio-guide",
  "website-security-mistakes", "why-every-small-business-needs-a-website"
) | ForEach-Object { Need "content/blog/$_.mdx" }

Section "Images (public/images)"
@(
  "nds-logo.png", "og-share.png", "nikhil.jpg",
  "projects/dseu-portal.webp", "projects/rc-club.webp", "projects/apex-insights.webp",
  "projects/op-kids.webp",
  "blog/freelancer-agency.webp", "blog/mobile-first.webp", "blog/pricing.webp",
  "blog/pwa-vs-native.webp", "blog/security.webp", "blog/seo.webp",
  "blog/small-business-website.webp", "blog/student-portfolio.webp", "blog/student-tools.webp"
) | ForEach-Object { Need "public/images/$_" }

Section "Stray / duplicate files (nahi hone chahiye)"
$strays = @(
  "src/app/home",                 # purana duplicate home page -> /home route banata hai
  "src/components/Template.tsx",  # template.tsx sirf src/app/ me hona chahiye
  "public/file.svg", "public/globe.svg", "public/next.svg", "public/vercel.svg", "public/window.svg"
)
foreach ($s in $strays) {
  if (Test-Path -LiteralPath $s) {
    $script:stray++
    if ($Fix) {
      Remove-Item -LiteralPath $s -Recurse -Force
      Write-Host "  DELETED  $s" -ForegroundColor Yellow
    } else {
      Write-Host "  STRAY    $s" -ForegroundColor Yellow
    }
  }
}
if ($script:stray -eq 0) { Write-Host "  Koi stray file nahi" -ForegroundColor Green }
elseif (-not $Fix) { Write-Host "  (Delete karne ke liye: .\check-project.ps1 -Fix)" -ForegroundColor DarkGray }

Section ".env.local keys (values print nahi hoti)"
# Zaroori: Supabase (forms + admin + testimonials), ADMIN_EMAIL (admin login),
# Turnstile (production me khali ho to contact forms BLOCK ho jate hain).
# Optional: RESEND_* (email alert), LEAD_HASH_SALT (default use hota hai).
$keys = @(
  "NEXT_PUBLIC_SITE_URL", "NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY", "ADMIN_EMAIL",
  "NEXT_PUBLIC_TURNSTILE_SITE_KEY", "TURNSTILE_SECRET_KEY",
  "RESEND_API_KEY", "RESEND_FROM", "LEADS_TO_EMAIL", "LEAD_HASH_SALT"
)
if (Test-Path -LiteralPath ".env.local") {
  $lines = Get-Content ".env.local"
  foreach ($k in $keys) {
    $line = $lines | Where-Object { $_ -match "^\s*$k\s*=" } | Select-Object -First 1
    # inline comment (  # ...) hata ke dekho, warna "KEY=   # note" bhi filled dikhta hai
    $clean = if ($line) { ($line -replace '\s+#.*$', '').Trim() } else { $null }
    if (-not $line) { Write-Host "  MISSING  $k" -ForegroundColor Red }
    elseif ($clean -match "=\s*(""""|'')?$") { Write-Host "  EMPTY    $k" -ForegroundColor Yellow }
    else { Write-Host "  OK       $k" -ForegroundColor Green }
  }
} else {
  Write-Host "  .env.local nahi mili" -ForegroundColor Red
}

Section "Summary"
if ($script:missing -eq 0) { Write-Host "  Saari required files maujood hain." -ForegroundColor Green }
else { Write-Host "  $($script:missing) file(s) MISSING - upar red lines dekho." -ForegroundColor Red }
if ($script:stray -gt 0 -and -not $Fix) { Write-Host "  $($script:stray) stray item(s) mile." -ForegroundColor Yellow }

if ($Build) {
  Section "npm run lint"
  npm run lint
  Section "tsc --noEmit"
  npx tsc --noEmit
  Section "npm run build"
  npm run build
}