// Pricing ka saara data ek jagah. Price badalna ho to sirf yahin badlo.

export type Plan = {
  id: string;
  tag: string;
  name: string;
  price: string;
  for: string;
  delivery: string;
  includes: readonly string[];
  note?: string;
  popular?: boolean;
  waText: string;
};

export const BUSINESS_PLANS: readonly Plan[] = [
  {
    id: "starter",
    tag: "Starter",
    name: "Landing Page",
    price: "₹7,999",
    for: "Shop, salon, tutor, personal brand",
    delivery: "7–10 days",
    includes: [
      "1 responsive page",
      "WhatsApp & contact CTA",
      "Mobile + fast loading",
      "1 revision round",
      "Hosting setup guide",
    ],
    note: "Logo design, extra pages & content writing — extra charge",
    waText: "Hi Nikhil! I want the Landing Page package (₹7,999). Can we discuss?",
  },
  {
    id: "business",
    tag: "Most Popular",
    name: "Business Website",
    price: "₹18,999",
    for: "Coaching, clinic, agency, restaurant",
    delivery: "2–3 weeks",
    includes: [
      "Up to 5 pages",
      "Services + contact + gallery",
      "SEO-ready + social links",
      "WhatsApp inquiry flow",
      "2 revision rounds",
      "30-day bug support",
    ],
    note: "Blog, Hindi copy & admin panel — add-on available",
    popular: true,
    waText: "Hi Nikhil! I want the Business Website package (₹18,999). Can we discuss?",
  },
  {
    id: "ecommerce",
    tag: "Full build",
    name: "E-Commerce / PWA",
    price: "₹34,999",
    for: "Online store, food ordering, bookings",
    delivery: "4–6 weeks",
    includes: [
      "Up to 50 products (you provide)",
      "Cart + Razorpay setup",
      "Order alerts (email / WhatsApp)",
      "Installable PWA on mobile",
      "3 revision rounds",
      "30-day launch support",
    ],
    note: "Unlimited products & delivery app — custom quote",
    waText: "Hi Nikhil! I want the E-Commerce / PWA package (₹34,999). Can we discuss?",
  },
] as const;

export const BUSINESS_PERKS = [
  "Free consultation",
  "50% advance to start",
  "30-day bug support",
  "You own your domain",
] as const;

export const COMPARE_ROWS: readonly { label: string; values: readonly [string, string, string] }[] = [
  { label: "Pages", values: ["1 page", "Up to 5", "Store + checkout"] },
  { label: "Best for", values: ["Shop, salon, tutor", "Business, clinic", "Online store, PWA"] },
  { label: "Revisions", values: ["1 round", "2 rounds", "3 rounds"] },
  { label: "Delivery", values: ["7–10 days", "2–3 weeks", "4–6 weeks"] },
  { label: "WhatsApp CTA", values: ["✓", "✓", "✓"] },
  { label: "SEO basics", values: ["✓", "✓", "✓"] },
  { label: "Payment gateway", values: ["—", "—", "Razorpay"] },
  { label: "Bug support", values: ["—", "30 days", "30 days"] },
];

const studentMsg = (name: string, price: string) =>
  `Hi Nikhil! I am a college student and want the ${name} package (${price}). I can share my college ID.`;

export const STUDENT_PLANS: readonly Plan[] = [
  {
    id: "student-portfolio",
    tag: "Portfolio",
    name: "Student Portfolio",
    price: "₹3,499",
    for: "Internships, placements & personal brand",
    delivery: "5–7 days",
    includes: ["1-page portfolio site", "About + Projects + Contact", "GitHub, LinkedIn & resume link", "1 revision round"],
    waText: studentMsg("Student Portfolio", "₹3,499"),
  },
  {
    id: "student-club",
    tag: "Landing",
    name: "Club / Fest / Event Page",
    price: "₹4,999",
    for: "College club, fest, society or event",
    delivery: "7–10 days",
    includes: ["1 responsive landing page", "Event info + registration CTA", "WhatsApp / form contact", "1 revision round"],
    waText: studentMsg("Club / Fest / Event Page", "₹4,999"),
  },
  {
    id: "student-mini",
    tag: "Website",
    name: "Mini Website",
    price: "₹9,999",
    for: "Student startup, NGO or college project",
    delivery: "2 weeks",
    includes: ["Up to 3 pages", "About + services + contact", "Mobile responsive + SEO basics", "2 revision rounds"],
    waText: studentMsg("Mini Website", "₹9,999"),
  },
  {
    id: "student-uiux",
    tag: "Design",
    name: "UI/UX Design",
    price: "₹1,999",
    for: "College project mockups & wireframes",
    delivery: "3–5 days",
    includes: ["Up to 3 screen mockups", "Wireframe + color style", "Figma / image export", "1 revision round"],
    waText: studentMsg("UI/UX Design", "₹1,999"),
  },
  {
    id: "student-pwa",
    tag: "PWA / App",
    name: "Student App / PWA",
    price: "₹18,999",
    for: "Final-year project or campus app",
    delivery: "3–4 weeks",
    includes: ["Installable PWA or web app", "Core features (scope-based)", "Mobile responsive UI", "2 revision rounds"],
    waText: studentMsg("Student App / PWA", "₹18,999"),
  },
  {
    id: "student-custom",
    tag: "Custom",
    name: "Other Student Project",
    price: "Let's discuss",
    for: "Something unique for your college work",
    delivery: "Timeline on call",
    includes: ["Dashboards & admin panels", "Multi-page college portals", "Internship deliverables", "Free scope discussion"],
    waText:
      "Hi Nikhil! I am a college student with a custom project idea. Can we discuss scope and student pricing? I can share my college ID.",
  },
] as const;

export const STUDENT_PERKS = [
  "🎓 Valid college ID required",
  "Same quality, student scope",
  "50% advance to start",
  "WhatsApp updates throughout",
] as const;

export const DEAL_STEPS = [
  { title: "Free call", text: "you share idea, I suggest the right package" },
  { title: "50% advance", text: "project starts after confirmation" },
  { title: "Build + revisions", text: "updates on WhatsApp throughout" },
  { title: "50% on delivery", text: "site goes live, you approve, done" },
] as const;

export const PRICING_FAQ = [
  {
    q: "Domain aur hosting kaun lega?",
    a: "Aap apna domain khud register kar sakte ho (GoDaddy, Namecheap, etc.) — main setup guide dunga. Hosting ke liye free tier options (Render, Netlify, Vercel) ya paid hosting — project ke hisaab se suggest karunga. Domain aapke naam pe hi rahega.",
  },
  {
    q: "Payment kaise hoti hai?",
    a: "50% advance se project start hota hai, 50% delivery pe — UPI / bank transfer / Google Pay. Package confirm hone ke baad invoice-style summary WhatsApp pe bhej deta hoon.",
  },
  {
    q: "Kitne revisions milte hain?",
    a: "Har package mein fixed revision rounds hain (1–3). Scope ke andar changes included hain. Naye pages ya major redesign alag quote pe hote hain — pehle se clear rahega.",
  },
  {
    q: "Student offer ke liye college ID chahiye?",
    a: "Haan — valid college ID (photo on WhatsApp) required hai student packages ke liye. Student scope regular packages se chhota hota hai: kam pages, kam revisions, portfolio/club/project focus.",
  },
  {
    q: "Delivery time delay ho sakti hai?",
    a: "Timeline package ke saath clear hoti hai. Agar aap content (text, photos) late bhejoge to delivery shift ho sakti hai — isliye main shuru se checklist share karta hoon. Updates WhatsApp pe milte rahenge.",
  },
  {
    q: "Launch ke baad support milta hai?",
    a: "Business & E-Commerce packages mein 30-day bug support included hai. Uske baad monthly maintenance (from ₹1,499/mo) ya one-time fixes — jo suit kare.",
  },
] as const;

// ---------- Calculator config ----------
export const CALC_TYPES = [
  { id: "landing", label: "Landing Page", base: 7999, time: "7–10 days" },
  { id: "business", label: "Business Website", base: 18999, time: "2–3 weeks" },
  { id: "ecommerce", label: "E-Commerce / PWA", base: 34999, time: "4–6 weeks" },
  { id: "portal", label: "Portal / Dashboard", base: 45000, time: "4–8 weeks" },
  { id: "custom", label: "Custom Solution", base: 60000, time: "6–10 weeks" },
] as const;

export const CALC_FEATURES = [
  { id: "seo", label: "SEO Setup", price: 2500 },
  { id: "blog", label: "Blog Section", price: 4000 },
  { id: "admin", label: "Admin Panel", price: 8000 },
  { id: "whatsapp", label: "WhatsApp Flow", price: 3000 },
  { id: "pwa", label: "PWA / Installable", price: 12000 },
  { id: "payment", label: "Payment Gateway", price: 6000 },
] as const;

export const RUSH_MULTIPLIER = 1.2;