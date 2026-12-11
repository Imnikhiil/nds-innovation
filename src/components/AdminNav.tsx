import Link from "next/link";
import { logout } from "@/app/admin/actions";

export default function AdminNav({ current }: { current: "leads" | "testimonials" | "subscribers" }) {
  const link = (active: boolean) =>
    `rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
      active ? "bg-fg text-base" : "border border-line-strong text-fg-dim hover:bg-white/5"
    }`;

  return (
    <nav aria-label="Admin" className="mb-8 flex flex-wrap items-center gap-2">
      <Link href="/admin" className={link(current === "leads")}>
        Leads
      </Link>
      <Link href="/admin/testimonials" className={link(current === "testimonials")}>
        Testimonials
      </Link>
      <Link href="/admin/subscribers" className={link(current === "subscribers")}>
        Subscribers
      </Link>
      <form action={logout} className="ml-auto">
        <button
          type="submit"
          className="rounded-full border border-line-strong px-4 py-1.5 text-sm text-fg-dim transition-colors hover:bg-white/5"
        >
          Logout
        </button>
      </form>
    </nav>
  );
}