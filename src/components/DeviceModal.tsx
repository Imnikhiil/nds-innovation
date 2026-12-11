"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type Shots = { desktop?: string; mobile?: string };
type Device = "desktop" | "mobile";

type Props = {
  title: string;
  category: string;
  href: string | null;
  shots: Shots;
  onClose: () => void;
};

const scroller =
  "overflow-y-auto overflow-x-hidden [scrollbar-width:thin] [scrollbar-color:#555_transparent]";

// Native <dialog>: Esc se band, focus trap aur backdrop browser khud sambhalta hai.
export default function DeviceModal({ title, category, href, shots, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();
  const available = (["desktop", "mobile"] as const).filter((d) => shots[d]);
  const [device, setDevice] = useState<Device>(available[0] ?? "desktop");

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (!d.open) d.showModal();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // peeche ka page scroll na ho
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const src = shots[device];

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close(); // backdrop click
      }}
      aria-label={`${title} preview`}
      className="m-auto max-h-[94vh] w-[min(94vw,980px)] overflow-visible bg-transparent p-0 text-fg backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl border border-line-strong bg-surface p-4 shadow-card sm:p-6"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="truncate font-display text-lg font-bold">{title}</h2>
            <p className="text-xs text-fg-faint">{category}</p>
          </div>

          {available.length > 1 ? (
            <div
              role="group"
              aria-label="Device"
              className="flex rounded-full border border-line-strong p-1 text-sm"
            >
              {available.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDevice(d)}
                  aria-pressed={device === d}
                  className={`rounded-full px-4 py-1 font-medium transition-colors ${
                    device === d ? "bg-accent-btn text-white" : "text-fg-dim hover:text-fg"
                  }`}
                >
                  {d === "desktop" ? "Laptop" : "Phone"}
                </button>
              ))}
            </div>
          ) : null}

          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close preview"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-lg text-fg-dim transition-colors hover:bg-white/5 hover:text-fg"
          >
            ✕
          </button>
        </div>

        {/* Device */}
        <div className="mt-6 flex justify-center">
          {src && device === "desktop" ? (
            <div className="w-full" style={{ maxWidth: "min(860px, calc((94vh - 230px) * 1.6))" }}>
              <div className="rounded-t-2xl bg-[#1e1c16] p-2.5 ring-1 ring-white/10 sm:p-3">
                <div aria-hidden="true" className="mx-auto mb-1.5 h-1.5 w-1.5 rounded-full bg-white/20" />
                <div className={`${scroller} aspect-[16/10] rounded-md bg-white`}>
                  <Image
                    src={src}
                    alt={`${title} on a laptop`}
                    width={1440}
                    height={900}
                    sizes="(max-width: 900px) 92vw, 860px"
                    className="h-auto w-full"
                  />
                </div>
              </div>
              <div
                aria-hidden="true"
                className="relative left-1/2 h-3 w-[108%] -translate-x-1/2 rounded-b-2xl bg-gradient-to-b from-[#3a362c] to-[#1e1c16] sm:h-4"
              >
                <div className="mx-auto h-1 w-24 rounded-b-md bg-black/40" />
              </div>
            </div>
          ) : null}

          {src && device === "mobile" ? (
            <div
              className="relative w-full rounded-[2.4rem] bg-[#1e1c16] p-2.5 ring-1 ring-white/10"
              style={{ maxWidth: "min(270px, calc((94vh - 230px) * 0.47))" }}
            >
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-4 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-black"
              />
              <div className={`${scroller} aspect-[9/19] rounded-[1.9rem] bg-white`}>
                <Image
                  src={src}
                  alt={`${title} on a phone`}
                  width={390}
                  height={844}
                  sizes="270px"
                  className="h-auto w-full"
                />
              </div>
            </div>
          ) : null}
        </div>

        {/* Footer */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm">
          <p className="text-fg-faint">Screen ke andar scroll karke poora page dekho.</p>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold transition-opacity hover:opacity-70"
            >
              Visit live site →
            </a>
          ) : null}
        </div>
      </motion.div>
    </dialog>
  );
}