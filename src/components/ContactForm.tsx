"use client";

import { useState, useTransition, type FormEvent } from "react";
import { submitLead } from "@/app/actions/lead";
import TurnstileWidget from "@/components/TurnstileWidget";
import { BUDGET_OPTIONS, SERVICE_OPTIONS } from "@/lib/packages";
import { SITE, waLink } from "@/lib/site";

type Fields = {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", email: "", phone: "", service: "", budget: "", message: "" };

const input =
  "mt-1.5 w-full rounded-xl border border-line-strong bg-base px-4 py-2.5 text-sm text-fg placeholder:text-fg-faint transition-colors focus:border-white/40 focus:outline-none";

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email";
  if (f.phone.trim() && f.phone.replace(/\D/g, "").length < 10)
    e.phone = "Phone number kam se kam 10 digits ka hona chahiye";
  if (!f.service) e.service = "Select a service";
  if (f.message.trim().length < 10) e.message = "Please describe your project (min 10 characters)";
  return e;
}

function buildWhatsAppText(v: Fields) {
  return [
    `Hi Nikhil! I'm ${v.name.trim()}.`,
    `Service: ${v.service}`,
    v.budget ? `Budget: ${v.budget}` : "",
    "",
    v.message.trim(),
    "",
    `Email: ${v.email.trim()}`,
    v.phone.trim() ? `Phone: ${v.phone.trim()}` : "",
  ]
    .filter((l, i, arr) => l !== "" || (arr[i - 1] !== "" && i !== arr.length - 1))
    .join("\n");
}

export default function ContactForm() {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [token, setToken] = useState("");
  const [serverError, setServerError] = useState("");
  const [saved, setSaved] = useState<{ waText: string } | null>(null);
  const [pending, startTransition] = useTransition();

  function set<K extends keyof Fields>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const found = validate(values);
    setErrors(found);
    setServerError("");
    if (Object.keys(found).length > 0) return;

    const fd = new FormData(ev.currentTarget); // honeypot "website" bhi isme aata hai
    fd.set("source", "contact");
    fd.set("turnstile", token);
    const waText = buildWhatsAppText(values);

    startTransition(async () => {
      const res = await submitLead(fd);
      if (res.ok) {
        setSaved({ waText });
        setValues(EMPTY);
      } else {
        setServerError(res.error);
      }
    });
  }

  if (saved) {
    return (
      <div role="status" aria-live="polite" className="space-y-4">
        <p className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300">
          Thanks! Aapka message mil gaya. Main 24 ghante ke andar reply karunga.
        </p>
        <p className="text-sm text-fg-dim">Jaldi baat karni ho to WhatsApp pe bhi message bhej do:</p>
        <div className="flex flex-wrap gap-3">
          <a
            href={waLink(saved.waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl bg-fg px-5 py-3 text-sm font-semibold text-base transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:bg-white"
          >
            Also message on WhatsApp →
          </a>
          <button
            type="button"
            onClick={() => setSaved(null)}
            className="inline-flex items-center justify-center rounded-xl border border-line-strong px-5 py-3 text-sm font-semibold transition-colors hover:bg-white/5"
          >
            Send another
          </button>
        </div>
      </div>
    );
  }

  const err = (k: keyof Fields) => (errors[k] ? `${k}-error` : undefined);

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {/* Honeypot: insaan ko dikhta nahi, bots bhar dete hain */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium">
            Your Name *
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            className={input}
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={err("name")}
          />
          {errors.name ? (
            <p id="name-error" className="mt-1 text-xs text-red-400">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-medium">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={input}
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={err("email")}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1 text-xs text-red-400">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="phone" className="text-sm font-medium">
          Phone Number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className={input}
          value={values.phone}
          onChange={(e) => set("phone", e.target.value)}
          aria-invalid={!!errors.phone}
          aria-describedby={err("phone")}
        />
        {errors.phone ? (
          <p id="phone-error" className="mt-1 text-xs text-red-400">
            {errors.phone}
          </p>
        ) : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className="text-sm font-medium">
            What Do You Need? *
          </label>
          <select
            id="service"
            name="service"
            className={input}
            value={values.service}
            onChange={(e) => set("service", e.target.value)}
            aria-invalid={!!errors.service}
            aria-describedby={err("service")}
          >
            <option value="">Select a service</option>
            {SERVICE_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          {errors.service ? (
            <p id="service-error" className="mt-1 text-xs text-red-400">
              {errors.service}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="budget" className="text-sm font-medium">
            Budget Range
          </label>
          <select
            id="budget"
            name="budget"
            className={input}
            value={values.budget}
            onChange={(e) => set("budget", e.target.value)}
          >
            <option value="">Select package / budget</option>
            {BUDGET_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium">
          Tell Me About Your Project *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={input}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={err("message")}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1 text-xs text-red-400">
            {errors.message}
          </p>
        ) : null}
      </div>

      <TurnstileWidget onToken={setToken} />

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center rounded-xl bg-fg px-5 py-3 text-sm font-semibold text-base transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:bg-white active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Sending…" : "Send Message →"}
      </button>

      <div role="alert" aria-live="assertive">
        {serverError ? (
          <div className="space-y-2 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300">
            <p>{serverError}</p>
            <a
              href={waLink(buildWhatsAppText(values))}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-4"
            >
              WhatsApp pe bhej do →
            </a>
          </div>
        ) : null}
      </div>

      <p className="text-xs text-fg-faint">
        Aapki details sirf reply karne ke liye use hoti hain. Ya seedha email karo:{" "}
        <a href={`mailto:${SITE.email}`} className="underline underline-offset-2 hover:text-fg">
          {SITE.email}
        </a>
        .
      </p>
    </form>
  );
}