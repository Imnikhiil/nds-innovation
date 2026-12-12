"use client";

import Image from "next/image";
import Icon from "@/components/Icon";
import { useEffect, useState } from "react";

// Browser mockup carousel + 4 floating badges (desktop par float, mobile/tablet par grid).
// Images: public/images/nds-logo.png aur public/images/projects/*.webp
const SLIDES = [
  { src: "/images/nds-logo-square.png", alt: "NDS Innovation", url: "ndsinnovation.com" },
  { src: "/images/projects/dseu-portal.webp", alt: "DSEU Portal", url: "dseu-rajokri-campus-portal.onrender.com" },
  { src: "/images/projects/rc-club.webp", alt: "RC Innovation Club", url: "rc-innovation-club.onrender.com" },
  { src: "/images/projects/apex-insights.webp", alt: "Apex Insights", url: "myapexinsights.com" },
  { src: "/images/projects/op-kids.webp", alt: "OP Kids Pre School", url: "opkidsschool.in" },
] as const;

const BADGES = [
  { icon: "globe", title: "Websites", sub: "Fast & Responsive" },
  { icon: "smartphone", title: "PWA Apps", sub: "Installable" },
  { icon: "cart", title: "E-Commerce", sub: "Sell Online" },
  { icon: "zap", title: "5+ Live", sub: "Real projects" },
] as const;

export default function HeroMockup() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 3500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="hero-showcase">
      <div className="browser-mockup">
        <div className="browser-bar">
          <span className="browser-dot" />
          <span className="browser-dot" />
          <span className="browser-dot" />
          <span className="browser-url">{SLIDES[index].url}</span>
        </div>
        <div className="browser-screen-live">
          <div className="mockup-carousel">
            {SLIDES.map((s, i) => (
              <Image
                key={s.src}
                src={s.src}
                alt={s.alt}
                fill
                sizes="400px"
                priority={i === 0}
                className={`mockup-slide${i === index ? " active" : ""}`}
              />
            ))}
          </div>
          <div className="mockup-dots" aria-hidden="true">
            {SLIDES.map((s, i) => (
              <span key={s.src} className={`mockup-dot${i === index ? " active" : ""}`} />
            ))}
          </div>
        </div>
      </div>

      {BADGES.map((b, i) => (
        <div key={b.title} className={`float-badge badge-${i + 1}`}>
          <span className="flex text-accent" aria-hidden="true">
            <Icon name={b.icon} className="h-6 w-6" />
          </span>
          <div>
            <strong>{b.title}</strong>
            <small>{b.sub}</small>
          </div>
        </div>
      ))}
    </div>
  );
}