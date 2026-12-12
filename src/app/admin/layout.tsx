import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { SITE } from "@/lib/site";
import "./admin.css";

// Admin pages search engines ko kabhi nahi dikhne chahiye. Alag manifest = "NDS Admin" app ban kar install hota hai.
export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
  manifest: "/admin-app.webmanifest",
  appleWebApp: { capable: true, title: "NDS Admin", statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  colorScheme: "dark",
  viewportFit: "cover",
  interactiveWidget: "resizes-content", // keyboard khulne par layout shrink ho, input dhake nahi
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}