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
    q: "Who arranges the domain and hosting?",
    a: "You can register your domain yourself (GoDaddy, Namecheap, etc.) — I'll give you a setup guide. For hosting, I'll suggest free-tier options (Render, Netlify, Vercel) or paid hosting depending on the project. The domain always stays in your name.",
  },
  {
    q: "How does payment work?",
    a: "The project starts with a 50% advance and the other 50% is due on delivery — UPI / bank transfer / Google Pay. Once the package is confirmed, I'll send an invoice-style summary on WhatsApp.",
  },
  {
    q: "How many revisions do I get?",
    a: "Every package has a fixed number of revision rounds (1–3). Changes within the scope are included. New pages or a major redesign are quoted separately — this is made clear up front.",
  },
  {
    q: "Do I need a college ID for the student offer?",
    a: "Yes — a valid college ID (photo on WhatsApp) is required for student packages. Student scope is smaller than the regular packages: fewer pages, fewer revisions, focused on portfolio/club/project work.",
  },
  {
    q: "Can delivery get delayed?",
    a: "The timeline is agreed along with the package. If you send content (text, photos) late, delivery may shift — that's why I share a checklist from the start. You'll get updates on WhatsApp throughout.",
  },
  {
    q: "Do I get support after launch?",
    a: "Business & E-Commerce packages include 30-day bug support. After that, there's monthly maintenance (from ₹1,499/mo) or one-time fixes — whichever suits you.",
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