import Card from "./Card";
import Button from "./Button";
import { waLink } from "@/lib/site";
import type { Plan } from "@/lib/pricing";

export default function PlanCard({ plan }: { plan: Plan }) {
  const isPrice = plan.price.startsWith("₹");

  return (
    <Card tilt={!plan.popular} className={`flex flex-col ${plan.popular ? "border-accent/40 ring-1 ring-accent/30" : ""}`}>
      <span
        className={`w-fit rounded-full px-2.5 py-1 text-[11px] font-semibold ${
          plan.popular ? "bg-accent-btn text-white" : "bg-white/5 text-fg-dim"
        }`}
      >
        {plan.tag}
      </span>
      <h3 className="mt-4 font-display text-xl font-bold">{plan.name}</h3>
      <div className="mt-2 font-display text-3xl font-extrabold">
        {plan.price}
        {isPrice ? <span className="ml-1 text-sm font-medium text-fg-faint">onwards</span> : null}
      </div>
      <p className="mt-2 text-sm text-fg-dim">{plan.for}</p>
      <p className="mt-1 text-sm text-fg-faint">⏱ {plan.delivery}</p>

      <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-fg-faint">
        What&apos;s included
      </p>
      <ul className="mt-3 flex-1 space-y-2 text-sm">
        {plan.includes.map((i) => (
          <li key={i} className="flex gap-2 text-fg-dim">
            <span className="text-emerald-400" aria-hidden="true">
              ✓
            </span>
            {i}
          </li>
        ))}
      </ul>
      {plan.note ? <p className="mt-4 text-xs text-fg-faint">{plan.note}</p> : null}

      <Button
        href={waLink(plan.waText)}
        variant={plan.popular ? "primary" : "outline"}
        className="mt-6 w-full"
      >
        {isPrice ? "Book on WhatsApp →" : "Discuss on WhatsApp →"}
      </Button>
    </Card>
  );
}CaseStudyTabs