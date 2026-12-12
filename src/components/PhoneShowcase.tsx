"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type PhoneSlide = { name: string; category: string; src: string };

// Hero ke neeche phone-frame: asli project screenshots apne aap slide hote hain (sirf phone par dikhta hai).
export default function PhoneShowcase({ slides }: { slides: PhoneSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slides.length < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 3800);
    return () => clearInterval(id);
  }, [slides.length, paused]);

  if (slides.length === 0) return null;
  const current = slides[index];

  return (
    <div
      className="phone-showcase"
      role="group"
      aria-label="Live project previews"
      onPointerDown={() => setPaused(true)}
    >
      <div className="phone-frame">
        <span className="phone-notch" aria-hidden="true" />
        <div className="phone-screen">
          {slides.map((s, i) => (
            <div key={s.src} className={`phone-slide${i === index ? " active" : ""}`}>
              <Image
                src={s.src}
                alt={i === index ? `${s.name} on mobile` : ""}
                fill
                sizes="240px"
                className="phone-slide-img"
              />
            </div>
          ))}
        </div>
      </div>

      <p className="phone-caption" aria-live="polite">
        <span className="live-dot" aria-hidden="true" />
        <strong>{current.name}</strong>
        <small>{current.category}</small>
      </p>

      {slides.length > 1 ? (
        <div className="phone-dots">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-label={`Show ${s.name}`}
              aria-current={i === index}
              className={`phone-dot${i === index ? " active" : ""}`}
              onClick={() => {
                setIndex(i);
                setPaused(true);
              }}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}