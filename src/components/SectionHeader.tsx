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
    <Reveal className={`mb-8 max-w-2xl sm:mb-12 ${alignCls}`}>
      <span className="text-xs font-semibold uppercase tracking-widest text-fg-faint">
        {label}
      </span>
      <h2 className="mt-3 text-balance text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-4xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-3 text-[0.95rem] text-fg-dim sm:mt-4 sm:text-[1rem]">{subtitle}</p> : null}
    </Reveal>
  );
}