// Saara site content ek jagah. (icon = Icon.tsx ka key, emoji nahi) Text badalna ho to sirf yahin badlo.

export const PRICING_HINT = {
  business: "₹7,999",
  student: "₹1,999",
};

export const STATS = [
  { value: "5+", label: "Live Projects" },
  { value: "Free", label: "Consultation" },
  { value: "24hr", label: "Response Time" },
] as const;

export const TECH = ["HTML", "CSS", "JavaScript", "Next.js", "Flask", "PWA", "Supabase"] as const;

export type Service = {
  slug: string;
  icon: string;
  title: string;
  short: string;
  highlights: readonly string[];
  long: string;
  features: readonly string[];
};

export const SERVICES: readonly Service[] = [
  {
    slug: "website",
    icon: "globe",
    title: "Website Development",
    short: "Fast, mobile-friendly sites for businesses, portfolios, and landing pages.",
    highlights: ["Business & Portfolio Sites", "Landing Pages", "SEO Optimized"],
    long: "Business sites, portfolios, and landing pages. Mobile-first, loads fast, contact forms wired to WhatsApp.",
    features: [
      "Responsive Design",
      "SEO Optimization",
      "Fast Loading",
      "Landing Pages",
      "Portfolio Sites",
      "SSL & Security",
    ],
  },
  {
    slug: "pwa",
    icon: "smartphone",
    title: "PWA App Development",
    short: "Web apps that install on phones — works offline, no Play Store needed.",
    highlights: ["Progressive Web Apps", "Offline Support", "Push Notifications"],
    long: "Installable web apps — works like a native app without Play Store fees. Good for clubs, menus, and internal tools.",
    features: [
      "Installable on Home Screen",
      "Offline Functionality",
      "Push Notifications",
      "Fast Performance",
      "No App Store Needed",
      "Auto Updates",
    ],
  },
  {
    slug: "ecommerce",
    icon: "cart",
    title: "E-Commerce Solutions",
    short: "Online stores with cart, payments, and order alerts on WhatsApp.",
    highlights: ["Online Store Setup", "Payment Integration", "Order Management"],
    long: "Product catalog, cart, Razorpay checkout, and order alerts. You send product photos and prices — I set up the rest.",
    features: [
      "Product Management",
      "Payment Gateway",
      "Order Tracking",
      "Inventory System",
      "Customer Accounts",
      "Discount & Coupons",
    ],
  },
  {
    slug: "uiux",
    icon: "palette",
    title: "UI/UX Design",
    short: "Wireframes and mockups before code — so you know what you're getting.",
    highlights: ["Wireframes & Mockups", "User Experience", "Brand Identity"],
    long: "Wireframes and mockups before development — so layout and colours are locked before I code.",
    features: [
      "Wireframing",
      "High-Fidelity Mockups",
      "Prototyping",
      "User Experience",
      "Design Systems",
      "Brand Identity",
    ],
  },
  {
    slug: "maintenance",
    icon: "wrench",
    title: "Web Maintenance",
    short: "Updates, bug fixes, and small changes after launch — monthly plans available.",
    highlights: ["Regular Updates", "Bug Fixes", "Performance Tuning"],
    long: "Monthly updates, security patches, and small content changes — from ₹1,499/mo.",
    features: [
      "Regular Updates",
      "Security Monitoring",
      "Backup & Recovery",
      "Bug Fixes",
      "Performance Tuning",
      "Content Updates",
    ],
  },
  {
    slug: "custom",
    icon: "zap",
    title: "Custom Digital Solutions",
    short: "Dashboards, portals, tools — when a template package doesn't fit.",
    highlights: ["Custom Web Apps", "API Integration", "Business Automation"],
    long: "Campus portals, admin dashboards, APIs — when a standard package doesn't cover it.",
    features: [
      "Custom Web Apps",
      "Admin Dashboards",
      "API Development",
      "Third-Party Integrations",
      "Workflow Automation",
      "Database Solutions",
    ],
  },
];

export const WHY = [
  {
    icon: "code",
    title: "Clean Work",
    text: "Readable code, tested on mobile, no half-finished pages handed over.",
  },
  {
    icon: "target",
    title: "Personal Attention",
    text: "One client at a time gets my full focus — not juggling ten projects.",
  },
  {
    icon: "message",
    title: "Clear Communication",
    text: "Transparent pricing, real timelines, and direct updates throughout your project.",
  },
  {
    icon: "rocket",
    title: "Fast Delivery",
    text: "Efficient workflow and on-time delivery — fast and done right.",
  },
] as const;

export const PROCESS = [
  { step: "01", title: "Chat", text: "Tell me your vision. Free consultation, no pressure." },
  { step: "02", title: "Design", text: "Mockups first. You approve, then I start coding." },
  {
    step: "03",
    title: "Build",
    text: "I build, test, and send you updates on WhatsApp as I go.",
  },
  {
    step: "04",
    title: "Launch",
    text: "Deploy, hand over files, and fix anything that breaks in the first month.",
  },
  { step: "05", title: "Support", text: "I'm here after launch too — always just a message away." },
] as const;

export const COMMITMENTS = [
  {
    step: "01",
    title: "On-Time Delivery",
    text: "I respect your time. Clear deadlines, regular updates — and I deliver what I promise.",
  },
  {
    step: "02",
    title: "Package-Based Revisions",
    text: "1–3 revision rounds included per package — clear scope, no endless loops.",
  },
  {
    step: "03",
    title: "Post-Launch Support",
    text: "I'm here after launch too. Bug fixes, updates, questions — I'll handle it all.",
  },
] as const;

export type Project = {
  slug: string;
  kind: "Live" | "Concept";
  category: string;
  title: string;
  tagline: string;
  description: string;
  tags: readonly string[];
  // null = ye isi site ka project hai ("You're here"), undefined/string = link
  href: string | null;
};

export const PROJECTS: readonly Project[] = [
  {
    slug: "dseu-portal",
    kind: "Live",
    category: "Portal",
    title: "DSEU Rajokri Campus Portal",
    tagline: "Built for Delhi Skill and Entrepreneurship University — Rajokri Campus.",
    description:
      "Multi-role campus portal with student, faculty & admin dashboards — timetables, attendance, notices, and roster management.",
    tags: ["Flask", "Dashboards"],
    href: "https://dseu-rajokri-campus-portal.onrender.com",
  },
  {
    slug: "rc-innovation-club",
    kind: "Live",
    category: "Club Website",
    title: "RC Innovation Club",
    tagline: "DSEU Rajokri Campus — student innovation club.",
    description:
      "Full club platform: events, core team, gallery, resources, certificate verification, membership registration & contact — with theme switching.",
    tags: ["Website", "Certificates"],
    href: "https://rc-innovation-club.onrender.com/",
  },
  {
    slug: "apex-insights",
    kind: "Live",
    category: "Platform",
    title: "Apex Insights",
    tagline: "Market research & survey redirect platform for panel-based studies.",
    description:
      "Client site with panel redirect tracking, eligibility checks, live studies showcase, project brief flow, and secure respondent routing for quantitative & qualitative research.",
    tags: ["Website", "Redirect Tracking"],
    href: "https://myapexinsights.com/",
  },
  {
    slug: "op-kids-institute",
    kind: "Live",
    category: "Client Website",
    title: "OP Kids Pre School & OP Institute",
    tagline: "One website for two education brands — preschool and coaching institute, Mahavir Enclave, Delhi.",
    description:
      "Dual-brand school site with events & gallery, parent feedback, admission enquiries, video stories, and a role-based admin panel with brand-wise push alerts for the management team.",
    tags: ["Next.js", "Supabase"],
    href: "https://www.opkidsschool.in/",
  },
  {
    slug: "nds-innovation",
    kind: "Live",
    category: "Website",
    title: "NDS Innovation Website",
    tagline: "This site — the studio's own website.",
    description:
      "Dark minimal agency site with pricing, student packages, smooth animations, and WhatsApp inquiry flow.",
    tags: ["Next.js", "Tailwind CSS"],
    href: null,
  },
  {
    slug: "restaurant-app",
    kind: "Concept",
    category: "Concept PWA",
    title: "Restaurant Ordering App",
    tagline: "Design concept — sample UI to show PWA capabilities.",
    description:
      "Menu browsing, order tracking, and installable app experience for local restaurants.",
    tags: ["PWA", "Concept"],
    href: null,
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  // Sirf wahi dikhengi jinke liye verified: true hai.
  // Client ki written permission milne ke baad hi true karna.
  verified: boolean;
};

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    quote:
      "NDS Innovation built our entire campus portal from scratch — attendance tracking, timetable management, notices, and role-based dashboards for students, faculty, and admins. Everything was delivered ahead of schedule with excellent quality.",
    name: "DSEU Rajokri Campus",
    role: "Delhi Skill & Entrepreneurship University",
    verified: true,
  },
  {
    quote:
      "We needed a complete website for our innovation club — event management, team profiles, gallery, resource hub, and certificate verification. NDS Innovation delivered a polished, professional platform that truly represents our club's vision.",
    name: "Shanti Lal Dawar",
    role: "Club In-charge, RC Innovation Club",
    verified: true,
  },
  {
    quote:
      "We operate globally in the market research space and needed a platform with complex panel redirect tracking, respondent eligibility checks, and live studies showcase. NDS Innovation understood our international requirements and built a robust, scalable solution that works seamlessly across regions.",
    name: "Krishna Kumar",
    role: "Founder, Apex Insights",
    verified: true,
  },
  // Neeche 3 reviews ka koi project/proof site pe nahi hai. Verify hone tak hidden.
  {
    quote:
      "NDS Innovation built a modern, mobile-responsive website for my business. The design is clean, loads fast, and the WhatsApp integration brings in leads directly. Exactly what I needed to grow my online presence.",
    name: "Priya Mehta",
    role: "Small Business Owner",
    verified: false,
  },
  {
    quote:
      "As a student on a tight budget, I was worried about quality. NDS Innovation's student pricing was affordable and the portfolio site they built helped me stand out in interviews. Absolutely worth every rupee.",
    name: "Vikash Kumar",
    role: "B.Tech Student, DTU",
    verified: false,
  },
  {
    quote:
      "I've worked with agencies before — NDS Innovation delivered better results single-handedly. Direct communication, no middlemen, quick revisions. My e-commerce site loads fast and converts well.",
    name: "Mohit Agarwal",
    role: "E-commerce Entrepreneur",
    verified: false,
  },
];