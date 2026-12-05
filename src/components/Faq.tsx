// Native <details> accordion: JS nahi chahiye, keyboard + screen reader dono kaam karte hain.
type Item = { q: string; a: string };

export default function Faq({ items }: { items: readonly Item[] }) {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-line rounded-[var(--radius-card)] border border-line bg-card">
      {items.map((it) => (
        <details key={it.q} className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
            {it.q}
            <span
              aria-hidden="true"
              className="text-xl text-fg-faint transition-transform duration-300 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-fg-dim">{it.a}</p>
        </details>
      ))}
    </div>
  );
}