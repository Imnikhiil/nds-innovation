"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

// Purane site jaisa preloader: logo pulse + progress bar.
// Page "load" ke 300ms baad hide, aur 2.8s max par force-hide.
// layout.tsx ki inline script bhi yahi key padhti hai
const SEEN_KEY = "nds-preloaded";

export default function Preloader() {
  const [hidden, setHidden] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    // Sirf session ki pehli visit par dikhao. Layout ki chhoti script pehle hi CSS se chhupa deti hai
    // (flash na ho), yahan bas DOM se hata dete hain.
    try {
      if (sessionStorage.getItem(SEEN_KEY)) {
        // setState effect ke andar seedha nahi — next tick mein (lint: set-state-in-effect)
        const t = setTimeout(() => setGone(true), 0);
        return () => clearTimeout(t);
      }
    } catch {
      /* private mode: dikha do */
    }

    const hide = () => {
      setHidden(true);
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* ignore */
      }
    };
    const timers: ReturnType<typeof setTimeout>[] = [];

    if (document.readyState === "complete") {
      timers.push(setTimeout(hide, 300));
    } else {
      const onLoad = () => timers.push(setTimeout(hide, 300));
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
          width={182}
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