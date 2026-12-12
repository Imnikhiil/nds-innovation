"use client";

import Link from "next/link";
import { useState, useTransition, type FormEvent } from "react";
import { submitFeedback } from "@/app/actions/feedback";
import TurnstileWidget from "@/components/TurnstileWidget";
import { waLink } from "@/lib/site";

type Fields = {
  name: string;
  role: string;
  project: string;
  email: string;
  quote: string;
  rating: number;
  consent: boolean;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", role: "", project: "", email: "", quote: "", rating: 0, consent: false };

const input =
  "mt-1.5 w-full rounded-xl border border-line-strong bg-base px-4 py-2.5 text-sm text-fg placeholder:text-fg-faint transition-colors focus:border-white/40 focus:outline-none";

const RATING_WORDS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name";
  if (f.rating < 1) e.rating = "Please choose a rating";
  if (f.quote.trim().length < 20) e.quote = "Please write at least 20 characters";
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email";
  if (!f.consent) e.consent = "Please tick this box so I can show your review";
  return e;
}

export default function FeedbackForm() {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [hover, setHover] = useState(0);
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [serverError, setServerError] = useState("");
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();

  function set<K extends keyof Fields>(key: K, value: Fields[K]) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const found = validate(values);
    setErrors(found);
    setServerError("");
    if (Object.keys(found).length > 0) return;

    if (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !token) {
      setServerError("The spam check is still loading. Please wait a few seconds and try again.");
      return;
    }

    const fd = new FormData(ev.currentTarget); // honeypot "website" + rating + consent bhi isme aate hain
    fd.set("turnstile", token);

    startTransition(async () => {
      const res = await submitFeedback(fd);
      if (res.ok) {
        setDone(true);
        setValues(EMPTY);
      } else {
        setServerError(res.error);
        setToken("");
        setResetKey((k) => k + 1); // purana token use ho chuka — naya mangao
      }
    });
  }

  if (done) {
    return (
      <div role="status" aria-live="polite" className="space-y-5 text-center">
        <div className="text-4xl text-amber-400" aria-hidden="true">
          ★★★★★
        </div>
        <h2 className="font-display text-2xl font-bold">Thank you!</h2>
        <p className="mx-auto max-w-md text-sm text-fg-dim">
          Your feedback means a lot. I&apos;ll review it and it will appear on the website shortly.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl bg-fg px-5 py-3 text-sm font-semibold text-base transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:bg-white"
          >
            Back to home →
          </Link>
          <button
            type="button"
            onClick={() => setDone(false)}
            className="inline-flex items-center justify-center rounded-xl border border-line-strong px-5 py-3 text-sm font-semibold transition-colors hover:bg-white/5"
          >
            Send another
          </button>
        </div>
      </div>
    );
  }

  const shown = hover || values.rating;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {/* Honeypot: insaan ko dikhta nahi, bots bhar dete hain */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {/* ---------- Rating ---------- */}
      <fieldset>
        <legend className="text-sm font-medium">Your Rating *</legend>
        <div className="mt-2 flex items-center gap-3" onMouseLeave={() => setHover(0)}>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <label
                key={n}
                onMouseEnter={() => setHover(n)}
                className="cursor-pointer rounded-md text-4xl leading-none transition-transform duration-200 hover:scale-110 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent"
              >
                <input
                  type="radio"
                  name="rating"
                  value={n}
                  checked={values.rating === n}
                  onChange={() => set("rating", n)}
                  className="sr-only"
                />
                <span aria-hidden="true" className={n <= shown ? "text-amber-400" : "text-white/15"}>
                  ★
                </span>
                <span className="sr-only">
                  {n} star{n > 1 ? "s" : ""}
                </span>
              </label>
            ))}
          </div>
          <span className="min-w-20 text-sm text-fg-dim" aria-live="polite">
            {RATING_WORDS[shown]}
          </span>
        </div>
        {errors.rating ? <p className="mt-1 text-xs text-red-400">{errors.rating}</p> : null}
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fb-name" className="text-sm font-medium">
            Your Name *
          </label>
          <input
            id="fb-name"
            name="name"
            autoComplete="name"
            maxLength={100}
            className={input}
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "fb-name-error" : undefined}
          />
          {errors.name ? (
            <p id="fb-name-error" className="mt-1 text-xs text-red-400">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="fb-role" className="text-sm font-medium">
            Role / Company
          </label>
          <input
            id="fb-role"
            name="role"
            autoComplete="organization-title"
            maxLength={150}
            placeholder="e.g. Founder, ABC Traders"
            className={input}
            value={values.role}
            onChange={(e) => set("role", e.target.value)}
          />
        </div>
      </div>

      <div>
        <label htmlFor="fb-project" className="text-sm font-medium">
          What did I build for you?
        </label>
        <input
          id="fb-project"
          name="project"
          maxLength={150}
          placeholder="e.g. Business website, campus portal, PWA app"
          className={input}
          value={values.project}
          onChange={(e) => set("project", e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="fb-quote" className="text-sm font-medium">
          Your Review *
        </label>
        <textarea
          id="fb-quote"
          name="quote"
          rows={5}
          maxLength={800}
          placeholder="How was the experience? Design, communication, delivery time…"
          className={input}
          value={values.quote}
          onChange={(e) => set("quote", e.target.value)}
          aria-invalid={!!errors.quote}
          aria-describedby={errors.quote ? "fb-quote-error" : undefined}
        />
        <div className="mt-1 flex justify-between gap-3 text-xs">
          <span id="fb-quote-error" className="text-red-400">
            {errors.quote}
          </span>
          <span className="text-fg-faint">{values.quote.length}/800</span>
        </div>
      </div>

      <div>
        <label htmlFor="fb-email" className="text-sm font-medium">
          Email <span className="font-normal text-fg-faint">(optional, never shown publicly)</span>
        </label>
        <input
          id="fb-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={200}
          className={input}
          value={values.email}
          onChange={(e) => set("email", e.target.value)}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "fb-email-error" : undefined}
        />
        {errors.email ? (
          <p id="fb-email-error" className="mt-1 text-xs text-red-400">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-sm text-fg-dim">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={(e) => set("consent", e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#1167ee]"
          />
          <span>I allow NDS Innovation to show my name, role and review publicly on this website. *</span>
        </label>
        {errors.consent ? <p className="mt-1 text-xs text-red-400">{errors.consent}</p> : null}
      </div>

      <TurnstileWidget onToken={setToken} resetSignal={resetKey} />

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center rounded-xl bg-accent-btn px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(17,103,238,0.7)] transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:bg-accent-btn-hover active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Sending…" : "Submit Feedback →"}
      </button>

      <div role="alert" aria-live="assertive">
        {serverError ? (
          <div className="space-y-2 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300">
            <p>{serverError}</p>
            <a
              href={waLink("Hi Nikhil! I wanted to share feedback about your work.")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-4"
            >
              Send on WhatsApp →
            </a>
          </div>
        ) : null}
      </div>
    </form>
  );
}