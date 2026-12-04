import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  variant?: "primary" | "outline";
  className?: string;
  children: ReactNode;
  onClick?: () => void;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ease-smooth active:scale-[0.98]";

const variants = {
  primary: "bg-fg text-base hover:bg-white hover:-translate-y-0.5",
  outline:
    "border border-line-strong text-fg hover:bg-white/5 hover:border-white/30 hover:-translate-y-0.5",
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

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cls} onClick={onClick}>
      {children}
    </Link>
  );
}