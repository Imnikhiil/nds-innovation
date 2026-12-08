import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  // true => mouse ke saath halka 3D tilt (desktop par). Spotlight glow har card me hai.
  tilt?: boolean;
};

export default function Card({ children, className = "", tilt = false }: Props) {
  return (
    <div
      data-spot=""
      data-tilt={tilt ? "" : undefined}
      className={`card-fx h-full rounded-[var(--radius-card)] border border-line bg-card p-6 shadow-card transition-colors duration-300 hover:bg-card-hover ${className}`}
    >
      {children}
    </div>
  );
}