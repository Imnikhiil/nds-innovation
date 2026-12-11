"use client";

import { animate, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

type Props = {
  value: string; // e.g. "5+", "24hr", "100%", "Free" (number na ho to jaisa hai waisa dikhta hai)
  duration?: number;
  delay?: number;
  className?: string;
};

// Server pe final value render hoti hai (SEO + no-JS safe). Browser mein screen par aate hi 0 se count-up.
// Reduced-motion ya number na ho to kuch animate nahi hota.
export default function CountUp({ value, duration = 1.6, delay = 0, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const m = /^(\D*)(\d+(?:\.\d+)?)(.*)$/.exec(value);
    if (!el || !m || reduce) return;

    const [, prefix, num, suffix] = m;
    const target = Number(num);
    const decimals = num.includes(".") ? num.split(".")[1].length : 0;
    const show = (n: number) => {
      el.textContent = `${prefix}${n.toFixed(decimals)}${suffix}`;
    };

    show(0);
    let controls: ReturnType<typeof animate> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        controls = animate(0, target, {
          duration,
          delay,
          ease: [0.22, 1, 0.36, 1],
          onUpdate: show,
          onComplete: () => {
            el.textContent = value; // exact final text
          },
        });
      },
      { threshold: 0.4 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      controls?.stop();
      el.textContent = value;
    };
  }, [value, duration, delay, reduce]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`}>
      {value}
    </span>
  );
}