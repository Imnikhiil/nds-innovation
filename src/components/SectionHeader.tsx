import type { ReactNode } from "react";
import Reveal from "./Reveal";

type Props = {
  label: string;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
};

export default function SectionHeader({ label, title, subtitle, align = "center" }: Props) {
  const alignCls = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <Reveal className={`mb-12 max-w-2xl ${alignCls}`}>
      <span className="text-xs font-semibold uppercase tracking-widest text-fg-faint">
        {label}
      </span>
      <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-4 text-fg-dim">{subtitle}</p> : null}
    </Reveal>
  );
}