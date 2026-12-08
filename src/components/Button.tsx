import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  variant?: "primary" | "outline";
  className?: string;
  children: ReactNode;
  onClick?: () => void;
};

// relative + overflow-hidden: ripple aur shine button ke andar hi rehte hain.
// btn-fx => click par ripple (CardEffects.tsx handle karta hai).
const base =
  "btn-fx relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ease-smooth active:scale-[0.98]";

const variants = {
  primary:
    "btn-fx-primary bg-accent-btn text-white shadow-[0_8px_24px_-8px_rgba(17,103,238,0.7)] hover:bg-accent-btn-hover hover:-translate-y-0.5",
  outline:
    "border border-line-strong text-fg hover:bg-accent/10 hover:border-accent/50 hover:-translate-y-0.5",
} as const;

export default function Button({
  href,
  variant = "primary",
  className = "",
  children,
  onClick,
}: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const isExternal = /^https?:\/\//.test(href);
  const shine = variant === "primary" ? <span className="btn-shine" aria-hidden="true" /> : null;

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onClick}>
        <span className="relative z-[1] inline-flex items-center gap-2">{children}</span>
        {shine}
      </a>
    );
  }

  return (
    <Link href={href} className={cls} onClick={onClick}>
      <span className="relative z-[1] inline-flex items-center gap-2">{children}</span>
      {shine}
    </Link>
  );
}