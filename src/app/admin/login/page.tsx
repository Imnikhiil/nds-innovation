"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/app/admin/actions";

const input =
  "mt-1.5 w-full rounded-xl border border-line-strong bg-base px-4 py-2.5 text-sm text-fg focus:border-white/40 focus:outline-none";

export default function AdminLoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, null);

  return (
    <form action={action} className="space-y-4">
      <div>
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="username" required className={input} />
      </div>
      <div>
        <label htmlFor="password" className="text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={input}
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-fg px-5 py-3 text-sm font-semibold text-base transition-all hover:bg-white disabled:opacity-60"
      >
        {pending ? "Logging in…" : "Login"}
      </button>
      <div role="alert">{state?.error ? <p className="text-sm text-red-400">{state.error}</p> : null}</div>
    </form>
  );
}