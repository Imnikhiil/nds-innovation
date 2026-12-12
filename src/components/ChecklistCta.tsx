"use client";

import { useState, useTransition, type FormEvent } from "react";
import { subscribeForChecklist } from "@/app/actions/subscribe";
import TurnstileWidget from "@/components/TurnstileWidget";

const POINTS = ["46 checks across 7 stages", "Design, speed, SEO and security", "Printable PDF, tick as you go"];

// Email do => signed link se PDF download. `source` batata hai kahan se email aaya (home / blog post).
export default function ChecklistCta({ source = "home", id }: { source?: string; id?: string }) {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [error, setError] = useState("");
  const [link, setLink] = useState("");
  const [pending, startTransition] = useTransition();

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    // Spam check (Turnstile) abhi pura nahi hua to server ko call mat bhejo.
    if (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !token) {
      setError("The spam check is still loading. Please wait a few seconds and try again.");
      return;
    }
    const fd = new FormData(ev.currentTarget); // honeypot "website" bhi isme aata hai
    fd.set("source", source);
    fd.set("turnstile", token);

    startTransition(async () => {
      const res = await subscribeForChecklist(fd);
      if (res.ok) {
        setLink(`/download/checklist?t=${encodeURIComponent(res.token)}`);
        setEmail("");
      } else {
        setError(res.error);
        setToken("");
        setResetKey((k) => k + 1); // purana token use ho chuka — naya mangao
      }
    });
  }

  return (
    <div
      id={id}
      className="grid gap-8 rounded-3xl border border-line-strong bg-card px-6 py-10 shadow-card sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:items-center"
    >
      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-fg-faint">Free Download</span>
        <h2 className="mt-3 font-display text-2xl font-bold leading-tight sm:text-3xl">
          Website Launch <span className="gradient-text">Checklist</span>
        </h2>
        <p className="mt-3 text-sm text-fg-dim">
          Launching a business website? Go through the same checks I run before every launch, so nothing slow,
          broken or invisible goes live.
        </p>
        <ul className="mt-5 space-y-2 text-sm text-fg-dim">
          {POINTS.map((p) => (
            <li key={p} className="flex items-center gap-2.5">
              <span aria-hidden="true" className="text-accent">
                ✓
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>

      {link ? (
        <div role="status" aria-live="polite" className="space-y-4 text-center lg:text-left">
          <p className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300">
            Your checklist is ready.
          </p>
          <a
            href={link}
            className="inline-flex w-full items-center justify-center rounded-xl bg-accent-btn px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(17,103,238,0.7)] transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:bg-accent-btn-hover sm:w-auto"
          >
            Download PDF ↓
          </a>
          <p className="text-xs text-fg-faint">This link works for 24 hours. Come back here anytime for a new one.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          {/* Honeypot */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
              Website
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div>
            <label htmlFor={`cl-email-${source}`} className="text-sm font-medium">
              Your email
            </label>
            <input
              id={`cl-email-${source}`}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              maxLength={200}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              aria-invalid={!!error}
              aria-describedby={error ? `cl-error-${source}` : undefined}
              className="mt-1.5 w-full rounded-xl border border-line-strong bg-base px-4 py-3 text-sm text-fg placeholder:text-fg-faint transition-colors focus:border-white/40 focus:outline-none"
            />
          </div>

          <TurnstileWidget onToken={setToken} resetSignal={resetKey} />

          <button
            type="submit"
            disabled={pending}
            className="inline-flex w-full items-center justify-center rounded-xl bg-accent-btn px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(17,103,238,0.7)] transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:bg-accent-btn-hover active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? "Please wait…" : "Get the free checklist →"}
          </button>

          <div role="alert" aria-live="assertive">
            {error ? (
              <p id={`cl-error-${source}`} className="text-sm text-red-400">
                {error}
              </p>
            ) : null}
          </div>

          <p className="text-xs text-fg-faint">No spam. I may email you occasional web tips; unsubscribe anytime by replying.</p>
        </form>
      )}
    </div>
  );
}