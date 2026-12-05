"use client";

import { useState, useTransition, type FormEvent } from "react";
import { submitLead } from "@/app/actions/lead";
import TurnstileWidget from "@/components/TurnstileWidget";

export type QuoteSummary = {
  typeLabel: string;
  pages: number;
  features: string[];
  rush: boolean;
  totalLabel: string;
  time: string;
};

const input =
  "mt-1 w-full rounded-lg border border-line-strong bg-base px-3 py-2 text-sm text-fg focus:border-white/40 focus:outline-none";

// Calculator ke chune hue options lead ke saath DB mein save hote hain (quote wizard).
export default function QuoteLeadForm({ quote }: { quote: QuoteSummary }) {
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setError("");
    const fd = new FormData(ev.currentTarget);

    const email = String(fd.get("email") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    if (String(fd.get("name") ?? "").trim().length < 2) return setError("Please enter your name.");
    if (!email && !phone) return setError("Email ya phone number do.");

    fd.set("source", "quote");
    fd.set("service", quote.typeLabel);
    fd.set("budget", quote.totalLabel);
    fd.set(
      "message",
      [
        `Calculator quote: ${quote.typeLabel}, ${quote.pages} pages`,
        `Features: ${quote.features.length ? quote.features.join(", ") : "Standard package"}`,
        `Timeline: ${quote.rush ? "Rush (+20%)" : "Standard"} (~${quote.time})`,
        `Estimated: ${quote.totalLabel}`,
      ].join("\n"),
    );
    fd.set("quote", JSON.stringify(quote));
    fd.set("turnstile", token);

    startTransition(async () => {
      const res = await submitLead(fd);
      if (res.ok) setDone(true);
      else setError(res.error);
    });
  }

  if (done) {
    return (
      <p
        role="status"
        className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-left text-sm text-emerald-300"
      >
        Quote save ho gaya! Main jaldi contact karunga.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-4 space-y-3 text-left">
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div>
        <label htmlFor="q-name" className="text-xs font-medium">
          Name *
        </label>
        <input id="q-name" name="name" autoComplete="name" className={input} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <div>
          <label htmlFor="q-phone" className="text-xs font-medium">
            Phone / WhatsApp
          </label>
          <input id="q-phone" name="phone" type="tel" autoComplete="tel" className={input} />
        </div>
        <div>
          <label htmlFor="q-email" className="text-xs font-medium">
            Email
          </label>
          <input id="q-email" name="email" type="email" autoComplete="email" className={input} />
        </div>
      </div>
      <TurnstileWidget onToken={setToken} />
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl border border-line-strong px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-white/5 disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save this quote →"}
      </button>
      <div role="alert">{error ? <p className="text-xs text-red-400">{error}</p> : null}</div>
    </form>
  );
}