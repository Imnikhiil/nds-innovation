"use client";

import { useEffect, useRef } from "react";

// Top par patli progress bar — smooth (lerp) follow, purane site jaisi.
export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let current = 0;
    let target = 0;
    let ticking = false;

    const render = () => {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.1) current = target;
      bar.style.width = `${current}%`;
      if (Math.abs(target - current) > 0.1) {
        requestAnimationFrame(render);
      } else {
        ticking = false;
      }
    };

    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      target = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(render);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return <div ref={barRef} className="scroll-progress" aria-hidden="true" />;
}