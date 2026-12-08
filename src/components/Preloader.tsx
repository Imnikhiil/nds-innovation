"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

// Purane site jaisa preloader: logo pulse + progress bar.
// Page "load" ke 500ms baad hide, aur 2.8s max par force-hide.
export default function Preloader() {
  const [hidden, setHidden] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const hide = () => setHidden(true);
    const timers: ReturnType<typeof setTimeout>[] = [];

    if (document.readyState === "complete") {
      timers.push(setTimeout(hide, 500));
    } else {
      const onLoad = () => timers.push(setTimeout(hide, 500));
      window.addEventListener("load", onLoad, { once: true });
      timers.push(setTimeout(hide, 2800));
      return () => {
        window.removeEventListener("load", onLoad);
        timers.forEach(clearTimeout);
      };
    }
    return () => timers.forEach(clearTimeout);
  }, []);

  // Fade-out khatam hone ke baad DOM se hata do
  useEffect(() => {
    if (!hidden) return;
    const t = setTimeout(() => setGone(true), 900);
    return () => clearTimeout(t);
  }, [hidden]);

  if (gone) return null;

  return (
    <div className={`preloader${hidden ? " hidden" : ""}`} aria-hidden="true">
      <noscript>
        <style>{`.preloader{display:none!important}`}</style>
      </noscript>
      <div className="preloader-inner">
        <Image
          src="/images/nds-logo.png"
          alt=""
          width={120}
          height={120}
          priority
          className="preloader-logo-img"
        />
        <div className="preloader-bar">
          <div className="preloader-progress" />
        </div>
        <span className="preloader-text">{SITE.name}</span>
      </div>
    </div>
  );
}