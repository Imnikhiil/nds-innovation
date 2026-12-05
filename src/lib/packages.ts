// Contact form + contact page ke liye package/budget lists.
// Prices badalne ho to sirf yahin badlo (Phase 2 mein pricing page bhi isi se judega).

export const REGULAR_PACKAGES = [
  { name: "Landing Page", price: "₹7,999" },
  { name: "Business Website", price: "₹18,999" },
  { name: "E-Commerce / PWA", price: "₹34,999" },
  { name: "Custom Solution", price: "Let's discuss" },
] as const;

export const STUDENT_PACKAGES = [
  { name: "Student Portfolio", price: "₹3,499" },
  { name: "Club / Fest Page", price: "₹4,999" },
  { name: "Mini Website", price: "₹9,999" },
  { name: "UI/UX Design", price: "₹1,999" },
  { name: "Student App / PWA", price: "₹18,999" },
] as const;

export const SERVICE_OPTIONS = [
  "Student Portfolio",
  "Website Development",
  "PWA App Development",
  "E-Commerce Solution",
  "UI/UX Design",
  "Web Maintenance",
  "Custom Solution",
  "Other / Not Sure",
] as const;

export const BUDGET_OPTIONS = [
  "Student Portfolio — ₹3,499",
  "Club / Fest Page — ₹4,999",
  "Mini Website — ₹9,999",
  "UI/UX Design — ₹1,999",
  "Student App / PWA — ₹18,999",
  "Other Student Project — Let's discuss",
  "Landing Page — ₹7,999",
  "Business Website — ₹18,999",
  "E-Commerce / PWA — ₹34,999",
  "Custom Solution — Let's discuss",
  "Maintenance — from ₹1,499/mo",
  "Not sure — Let's discuss",
] as const;