"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  baseOpacity: number;
  pulse: number;
  pulseSpeed: number;
  drift: number;
  glow: boolean;
  opacity: number;
  proximity: number;
};

// Brand blue (globals.css ke --accent se match)
const ACCENT = { r: 59, g: 140, b: 255 };
const LINK_DIST = 145;
const REPEL_RADIUS = 130;
const MOUSE_INFLUENCE = 200;

// Purane site ka particle network (constellation) — same values, React ke saath.
// Extra: hero screen se bahar ho to animation pause (battery/CPU bachti hai).
export default function HeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.parentElement;
    if (!canvas || !hero) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let particles: Particle[] = [];
    let animId = 0;
    let visible = true;
    let w = 0;
    let h = 0;
    let mouseX = -1000;
    let mouseY = -1000;
    let smoothX = -1000;
    let smoothY = -1000;
    let time = 0;

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };
    hero.addEventListener("mousemove", onMove);
    hero.addEventListener("mouseleave", onLeave);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const create = () => {
      particles = [];
      // Mobile par kam particles: links ka loop O(n²) hai, phone ki battery/CPU bachti hai
      const small = w < 768;
      const count = Math.min(small ? 32 : 90, Math.max(small ? 24 : 50, Math.round((w * h) / 10000)));
      for (let i = 0; i < count; i++) {
        const glow = Math.random() < 0.18;
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: glow ? Math.random() * 1.4 + 1.6 : Math.random() * 0.9 + 0.5,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          baseOpacity: Math.random() * 0.15 + 0.15,
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: Math.random() * 0.015 + 0.008,
          drift: Math.random() * Math.PI * 2,
          glow,
          opacity: 0,
          proximity: 0,
        });
      }
    };

    const proximity = (x: number, y: number) => {
      if (smoothX < 0) return 0;
      const d = Math.hypot(x - smoothX, y - smoothY);
      if (d >= MOUSE_INFLUENCE) return 0;
      return (1 - d / MOUSE_INFLUENCE) ** 1.5;
    };

    const glowDot = (x: number, y: number, r: number, alpha: number) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r * 4);
      g.addColorStop(0, `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, ${alpha * 0.9})`);
      g.addColorStop(0.35, `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, ${alpha * 0.35})`);
      g.addColorStop(1, `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r * 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, ${Math.min(alpha * 1.4, 0.45)})`;
      ctx.fill();
    };

    const draw = () => {
      if (!visible) {
        animId = 0;
        return;
      }
      time += reduced ? 0 : 1;
      smoothX += (mouseX - smoothX) * 0.12;
      smoothY += (mouseY - smoothY) * 0.12;
      ctx.clearRect(0, 0, w, h);

      if (smoothX >= 0) {
        const aura = ctx.createRadialGradient(smoothX, smoothY, 0, smoothX, smoothY, MOUSE_INFLUENCE);
        aura.addColorStop(0, `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, 0.06)`);
        aura.addColorStop(0.5, `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, 0.02)`);
        aura.addColorStop(1, `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, 0)`);
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, w, h);
      }

      for (const p of particles) {
        if (!reduced) {
          const dm = Math.hypot(p.x - smoothX, p.y - smoothY);
          if (dm < REPEL_RADIUS && dm > 0) {
            const force = ((REPEL_RADIUS - dm) / REPEL_RADIUS) ** 2;
            const angle = Math.atan2(p.y - smoothY, p.x - smoothX);
            p.x += Math.cos(angle) * force * 2.2;
            p.y += Math.sin(angle) * force * 2.2;
          }
          p.x += p.vx + Math.sin(time * 0.008 + p.drift) * 0.12;
          p.y += p.vy + Math.cos(time * 0.007 + p.drift) * 0.12;
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;
          if (p.y < -10) p.y = h + 10;
          if (p.y > h + 10) p.y = -10;
        }
        p.opacity = p.baseOpacity + Math.sin(time * p.pulseSpeed + p.pulse) * 0.06;
        p.proximity = proximity(p.x, p.y);
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist >= LINK_DIST) continue;

          const fade = 1 - dist / LINK_DIST;
          const boost = Math.max(
            p.proximity,
            p2.proximity,
            proximity((p.x + p2.x) * 0.5, (p.y + p2.y) * 0.5),
          );
          const alpha = fade * (0.06 + boost * 0.14);

          const grad = ctx.createLinearGradient(p.x, p.y, p2.x, p2.y);
          grad.addColorStop(0, `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, ${alpha * (0.6 + p.proximity * 0.8)})`);
          grad.addColorStop(1, `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, ${alpha * (0.6 + p2.proximity * 0.8)})`);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 0.5 + fade * 0.4;
          ctx.stroke();
        }
      }

      for (const p of particles) {
        const alpha = Math.min(p.opacity + p.proximity * 0.18, 0.38);
        if (p.glow) {
          glowDot(p.x, p.y, p.r, alpha);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, ${alpha})`;
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    const start = () => {
      if (animId) cancelAnimationFrame(animId);
      resize();
      create();
      lastW = w;
      animId = requestAnimationFrame(draw);
    };

    // Mobile par scroll se address bar chhupne par "resize" aata hai — sirf width badle tab restart,
    // warna particles baar-baar reset hoke jhatke se dikhte hain.
    let lastW = 0;
    const onResize = () => {
      if (canvas.offsetWidth !== lastW) start();
    };

    start();
    window.addEventListener("resize", onResize);

    // Hero screen se bahar -> pause, wapas aaye -> resume
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !animId) animId = requestAnimationFrame(draw);
    });
    io.observe(hero);

    return () => {
      cancelAnimationFrame(animId);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      hero.removeEventListener("mousemove", onMove);
      hero.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-particles" aria-hidden="true" />;
}