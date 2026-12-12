"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Public site ka chrome (header, footer, floating buttons, preloader...) /admin par nahi chahiye —
// wahan admin ka apna app-shell hai.
export function PublicOnly({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return <>{children}</>;
}

export function SiteMain({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const admin = pathname.startsWith("/admin");
  return (
    <main id="main" className={admin ? undefined : "pt-[var(--header-h)]"}>
      {children}
    </main>
  );
}