"use client";

import { useEffect } from "react";

// Ek hi jagah se saare hover/click effects (delegated listeners):
//  - [data-spot]    -> mouse ke peeche chalta spotlight glow
//  - [data-tilt]    -> soft 3D tilt
//  - .magnetic-btn  -> button halka mouse ki taraf khinchta hai
//  - .btn-fx        -> click par ripple
// Mobile (<=768px) aur reduced-motion par spotlight/tilt/magnetic band.
type Anim = { tx: number; ty: number; cx: number; cy: number; raf: number };

export default function CardEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.matchMedia("(max-width: 768px)");
    const tilts = new WeakMap<HTMLElement, Anim>();
    const mags = new WeakMap<HTMLElement, Anim>();

    let spotEl: HTMLElement | null = null;
    let tiltEl: HTMLElement | null = null;
    let magEl: HTMLElement | null = null;

    const state = (map: WeakMap<HTMLElement, Anim>, el: HTMLElement) => {
      let st = map.get(el);
      if (!st) {
        st = { tx: 0, ty: 0, cx: 0, cy: 0, raf: 0 };
        map.set(el, st);
      }
      return st;
    };

    const runTilt = (el: HTMLElement, st: Anim) => {
      const tick = () => {
        st.cx += (st.tx - st.cx) * 0.12;
        st.cy += (st.ty - st.cy) * 0.12;
        if (Math.abs(st.cx) < 0.02 && Math.abs(st.cy) < 0.02 && st.tx === 0 && st.ty === 0) {
          el.style.transform = "";
          st.raf = 0;
          return;
        }
        el.style.transform = `perspective(800px) rotateX(${st.cy}deg) rotateY(${st.cx}deg)`;
        st.raf = requestAnimationFrame(tick);
      };
      if (!st.raf) st.raf = requestAnimationFrame(tick);
    };

    const runMag = (el: HTMLElement, st: Anim) => {
      const tick = () => {
        st.cx += (st.tx - st.cx) * 0.14;
        st.cy += (st.ty - st.cy) * 0.14;
        el.style.transform = `translate3d(${st.cx}px, ${st.cy}px, 0)`;
        if (Math.abs(st.tx - st.cx) > 0.05 || Math.abs(st.ty - st.cy) > 0.05) {
          st.raf = requestAnimationFrame(tick);
        } else {
          if (st.tx === 0 && st.ty === 0) el.style.transform = "";
          st.raf = 0;
        }
      };
      if (!st.raf) st.raf = requestAnimationFrame(tick);
    };

    const release = (kind: "tilt" | "mag", el: HTMLElement | null) => {
      if (!el) return;
      const st = state(kind === "tilt" ? tilts : mags, el);
      st.tx = 0;
      st.ty = 0;
      if (kind === "tilt") runTilt(el, st);
      else runMag(el, st);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduce.matches || small.matches) return;
      const t = e.target as Element | null;
      if (!t || !t.closest) return;

      // Spotlight
      const spot = t.closest<HTMLElement>("[data-spot]");
      if (spot !== spotEl) {
        spotEl?.classList.remove("is-spotlit");
        spotEl = spot;
      }
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
        spot.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
        spot.classList.add("is-spotlit");
      }

      // Tilt
      const tilt = t.closest<HTMLElement>("[data-tilt]");
      if (tilt !== tiltEl) {
        release("tilt", tiltEl);
        tiltEl = tilt;
      }
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        const st = state(tilts, tilt);
        st.tx = (x - 0.5) * 8;
        st.ty = (0.5 - y) * 6;
        runTilt(tilt, st);
      }

      // Magnetic button
      const mag = t.closest<HTMLElement>(".magnetic-btn");
      if (mag !== magEl) {
        release("mag", magEl);
        magEl = mag;
      }
      if (mag) {
        const r = mag.getBoundingClientRect();
        const st = state(mags, mag);
        st.tx = (e.clientX - r.left - r.width / 2) * 0.12;
        st.ty = (e.clientY - r.top - r.height / 2) * 0.12;
        runMag(mag, st);
      }
    };

    const onLeaveWindow = () => {
      spotEl?.classList.remove("is-spotlit");
      spotEl = null;
      release("tilt", tiltEl);
      tiltEl = null;
      release("mag", magEl);
      magEl = null;
    };

    const onClick = (e: MouseEvent) => {
      if (reduce.matches) return;
      const btn = (e.target as Element | null)?.closest<HTMLElement>(".btn-fx");
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const size = Math.max(r.width, r.height);
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - r.left - size / 2}px`;
      ripple.style.top = `${e.clientY - r.top - size / 2}px`;
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("click", onClick);
    document.documentElement.addEventListener("mouseleave", onLeaveWindow);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("click", onClick);
      document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
    };
  }, []);

  return null;
}