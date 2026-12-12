"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";

type TurnstileApi = {
  render: (
    el: HTMLElement,
    opts: {
      sitekey: string;
      theme?: "light" | "dark" | "auto";
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => string;
  remove: (id: string) => void;
  reset: (id: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

// Cloudflare Turnstile (explicit render, React-safe). Site key na ho to kuch render nahi hota.
// resetSignal: parent ise badhata hai (har server response ke baad) to naya token mangta hai —
// Turnstile token ek hi baar chalta hai, isliye dobara submit karne se pehle reset zaroori hai.
export default function TurnstileWidget({
  onToken,
  resetSignal = 0,
}: {
  onToken: (token: string) => void;
  resetSignal?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const idRef = useRef<string | null>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!siteKey) return;
    let widgetId: string | null = null;
    let timer: ReturnType<typeof setInterval> | undefined;

    const mount = () => {
      if (widgetId || !ref.current || !window.turnstile) return false;
      widgetId = window.turnstile.render(ref.current, {
        sitekey: siteKey,
        theme: "dark",
        callback: onToken,
        "expired-callback": () => onToken(""),
        "error-callback": () => onToken(""),
      });
      idRef.current = widgetId;
      return true;
    };

    if (!mount()) {
      // Script abhi load ho rahi hai — ready hone tak wait
      timer = setInterval(() => {
        if (mount() && timer) clearInterval(timer);
      }, 200);
    }

    return () => {
      if (timer) clearInterval(timer);
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
      idRef.current = null;
    };
  }, [siteKey, onToken]);

  useEffect(() => {
    if (resetSignal > 0 && idRef.current && window.turnstile) window.turnstile.reset(idRef.current);
  }, [resetSignal]);

  if (!siteKey) return null;

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="lazyOnload"
      />
      <div ref={ref} className="min-h-[65px]" />
    </>
  );
}