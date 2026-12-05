// Case studies ka content. Real results (users, load time, leads) mile to `results` mein daalo —
// wo section tabhi dikhega jab array khali na ho.

export type CaseStudy = {
  slug: string; // PROJECTS ke slug se match karta hai
  tabLabel: string;
  title: string;
  badges: readonly string[];
  problem: string;
  solution: string;
  features: readonly string[];
  stack: readonly string[];
  results: readonly { value: string; label: string }[];
  href: string | null;
};

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    slug: "dseu-portal",
    tabLabel: "DSEU Portal",
    title: "DSEU Rajokri Campus Portal",
    badges: ["Live", "Portal", "Flask"],
    problem:
      "DSEU Rajokri Campus needed a single digital system — students, faculty, and admins were juggling spreadsheets, WhatsApp groups, and paper notices. No unified portal existed.",
    solution:
      "Built a multi-role campus operating system with separate dashboards for each user type, real-time timetables, digital attendance, and a public-facing campus website.",
    features: [
      "Student, faculty & admin dashboards",
      "Digital attendance & timetables",
      "Notices, roster & class management",
      "Public campus website + PWA support",
      "Role-based access control",
    ],
    stack: ["Python", "Flask", "SQLite", "HTML/CSS/JS", "Render"],
    results: [],
    href: "https://dseu-rajokri-campus-portal.onrender.com",
  },
  {
    slug: "rc-innovation-club",
    tabLabel: "RC Club",
    title: "RC Innovation Club Website",
    badges: ["Live", "Club Website", "PWA"],
    problem:
      "RC Innovation Club at DSEU had no online presence — events, team info, and resources lived in Instagram posts and Google Forms with no central hub for students.",
    solution:
      "Designed and built a full club platform with events calendar, team gallery, resource downloads, certificate verification, and member registration — all in one place.",
    features: [
      "Events & announcements section",
      "Core team gallery with profiles",
      "Resources hub & certificate verification",
      "Member registration form",
      "Light/dark theme switching",
    ],
    stack: ["HTML", "CSS", "JavaScript", "PWA", "Render"],
    results: [],
    href: "https://rc-innovation-club.onrender.com/",
  },
  {
    slug: "apex-insights",
    tabLabel: "Apex Insights",
    title: "Apex Insights",
    badges: ["Live", "Client Work", "Platform"],
    problem:
      "Apex Insights needed a professional web presence for their market research business — panel redirect tracking, eligibility checks, and a way for clients to submit project briefs online.",
    solution:
      "Built a polished research platform website with live studies showcase, panel redirect flow explanation, contact brief form, and secure respondent routing for quantitative & qualitative studies.",
    features: [
      "Panel redirect start/end URL tracking",
      "Eligibility checks (country, age, gender, quota)",
      "Live studies dashboard",
      "Project brief submission form",
      "Services & methodology sections",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Responsive UI"],
    results: [],
    href: "https://myapexinsights.com/",
  },
  {
    slug: "nds-innovation",
    tabLabel: "NDS Site",
    title: "NDS Innovation Website",
    badges: ["Live", "Agency Site", "UI/UX"],
    problem:
      "As a solo freelancer, I needed a site that builds trust instantly — clear pricing, real portfolio, direct WhatsApp contact, and a premium feel without agency overhead.",
    solution:
      "Designed and built this agency site from scratch — dark minimal aesthetic, student pricing tier, calculator, scroll animations, and a WhatsApp inquiry flow on every CTA.",
    features: [
      "Dedicated pricing, calculator & student packages",
      "Portfolio with live project showcase",
      "WhatsApp inquiry flow on every CTA",
      "Smooth scroll reveals, reduced-motion friendly",
      "SEO-ready metadata",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    results: [],
    href: null,
  },
];