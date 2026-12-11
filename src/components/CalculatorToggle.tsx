"use client";

import { useState } from "react";
import { useHash } from "@/lib/useHash";
import PriceCalculator from "./PriceCalculator";

// Purane site jaisa: "Price Calculator" button dabao tabhi calculator khulta hai.
// URL #calculator ke saath aao to bhi khula rehta hai.
export default function CalculatorToggle() {
  const [toggled, setToggled] = useState<boolean | null>(null);
  const hash = useHash();
  const open = toggled ?? hash === "#calculator";

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setToggled(!open)}
          aria-expanded={open}
          aria-controls="calculator"
          className="inline-flex items-center justify-center rounded-xl bg-accent-btn px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:bg-accent-btn-hover active:scale-[0.98]"
        >
          {open ? "Hide Calculator" : "Price Calculator"}
        </button>
        <a
          href="#students"
          className="inline-flex items-center justify-center rounded-xl border border-line-strong px-5 py-2.5 text-sm font-semibold transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:bg-white/5"
        >
          For College Students →
        </a>
      </div>

      <div id="calculator" className="scroll-mt-24">
        {open ? (
          <div className="mt-10">
            <div className="mx-auto mb-8 max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-fg-faint">
                Estimate
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Project <span className="gradient-text">Calculator</span>
              </h2>
              <p className="mt-3 text-fg-dim">
                Pick your needs — get a ballpark price instantly. Final quote after we chat.
              </p>
            </div>
            <PriceCalculator />
          </div>
        ) : null}
      </div>
    </div>
  );
}