import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

// MDX ke elements ka styling (typography plugin ki zaroorat nahi).
export const mdxComponents = {
  h2: (p: ComponentPropsWithoutRef<"h2">) => (
    <h2 className="mt-12 mb-4 font-display text-2xl font-bold tracking-tight sm:text-3xl" {...p} />
  ),
  h3: (p: ComponentPropsWithoutRef<"h3">) => (
    <h3 className="mt-8 mb-3 font-display text-xl font-bold" {...p} />
  ),
  p: (p: ComponentPropsWithoutRef<"p">) => (
    <p className="my-5 leading-[1.8] text-fg-dim" {...p} />
  ),
  ul: (p: ComponentPropsWithoutRef<"ul">) => (
    <ul className="my-5 list-disc space-y-2 pl-6 leading-[1.75] text-fg-dim marker:text-fg-faint" {...p} />
  ),
  ol: (p: ComponentPropsWithoutRef<"ol">) => (
    <ol className="my-5 list-decimal space-y-2 pl-6 leading-[1.75] text-fg-dim marker:text-fg-faint" {...p} />
  ),
  strong: (p: ComponentPropsWithoutRef<"strong">) => <strong className="font-semibold text-fg" {...p} />,
  blockquote: (p: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="my-8 rounded-r-xl border-l-4 border-line-strong bg-card px-5 py-4 text-fg [&>p]:my-0"
      {...p}
    />
  ),
  code: (p: ComponentPropsWithoutRef<"code">) => (
    <code className="rounded bg-white/10 px-1.5 py-0.5 text-[0.9em]" {...p} />
  ),
  a: ({ href = "", ...rest }: ComponentPropsWithoutRef<"a">) => {
    const cls = "font-medium text-fg underline underline-offset-4 hover:opacity-70";
    if (href.startsWith("/") || href.startsWith("#")) {
      return <Link href={href} className={cls} {...rest} />;
    }
    return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest} />;
  },
};