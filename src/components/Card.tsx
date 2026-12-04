import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export default function Card({ children, className = "" }: Props) {
  return (
    <div
      className={`h-full rounded-[var(--radius-card)] border border-line bg-card p-6 shadow-card transition-colors duration-300 hover:bg-card-hover ${className}`}
    >
      {children}
    </div>
  );
}