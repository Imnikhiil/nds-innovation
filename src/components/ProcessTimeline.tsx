"use client";

import { useEffect, useRef, useState } from "react";

type Step = { readonly step: string; readonly title: string; readonly text: string };

// 5-step process: screen par aate hi steps ek-ek karke activate hote hain (700ms gap),
// rail fill hoti hai. Hover par us step par jump, mouse hatne par last step.
export default function ProcessTimeline({ steps }: { steps: readonly Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [index, setIndex] = useState(-1);
  const last = steps.length - 1;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (reduce) {
          setIndex(last);
          return;
        }
        setIndex(0);
        for (let i = 1; i <= last; i++) timers.push(setTimeout(() => setIndex(i), i * 700));
      },
      { threshold: 0.35 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [last]);

  const fill = index < 0 ? 0 : (index / last) * 100;

  return (
    <div className="process-wrap">
      <div className="process-rail" aria-hidden="true">
        <span className="process-rail-bg" />
        <span className="process-rail-fill" style={{ width: `${fill}%` }} />
      </div>
      <ol ref={ref} className="process-timeline" onMouseLeave={() => index >= 0 && setIndex(last)}>
        {steps.map((s, i) => (
          <li
            key={s.step}
            className={`process-step${i === index ? " is-active" : ""}${i < index ? " is-done" : ""}`}
            onMouseEnter={() => setIndex(i)}
          >
            <div className="process-number">
              <span>{s.step}</span>
            </div>
            <h3 className="font-display text-[1rem] font-bold">{s.title}</h3>
            <p className="mt-2 text-sm text-fg-dim">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}