"use client";

import { useEffect, useRef } from "react";

// Aurora + 3 blurred orbs. Orbs scroll par halka parallax karte hain (smooth lerp).
const ORBS = [
  { cls: "hero-orb-1", speed: 0.03 },
  { cls: "hero-orb-2", speed: 0.05 },
  { cls: "hero-orb-3", speed: 0.02 },
] as const;

export default function HeroBackdrop() {
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = ORBS.map((o, i) => ({ el: refs.current[i], speed: o.speed, y: 0 }));
    let scrollY = window.scrollY;
    let animating = false;

    const tick = () => {
      let moving = false;
      items.forEach((item) => {
        if (!item.el) return;
        const goal = scrollY * item.speed;
        const diff = goal - item.y;
        if (Math.abs(diff) > 0.05) {
          item.y += diff * 0.1;
          moving = true;
        } else {
          item.y = goal;
        }
        item.el.style.transform = `translate3d(0, ${item.y}px, 0)`;
      });
      if (moving) {
        requestAnimationFrame(tick);
      } else {
        animating = false;
      }
    };

    const onScroll = () => {
      scrollY = window.scrollY;
      if (!animating) {
        animating = true;
        requestAnimationFrame(tick);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    tick();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="hero-aurora" aria-hidden="true" />
      <div className="hero-bg" aria-hidden="true">
        {ORBS.map((o, i) => (
          <div
            key={o.cls}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={`hero-orb ${o.cls}`}
          />
        ))}
      </div>
    </>
  );
}