"use client";

import { useActionState, useState } from "react";
import { login, type LoginState } from "@/app/admin/actions";
import { AdIcon } from "@/components/admin/icons";

export default function AdminLoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, null);
  const [show, setShow] = useState(false);

  return (
    <form action={action} className="ad-form">
      <label className="ad-label" htmlFor="email">
        Email
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="next"
          required
          className="ad-input"
        />
      </label>

      <label className="ad-label" htmlFor="password">
        Password
        <span className="ad-pass">
          <input
            id="password"
            name="password"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="go"
            required
            className="ad-input"
          />
          <button
            type="button"
            className="ad-pass-toggle"
            aria-label={show ? "Hide password" : "Show password"}
            aria-pressed={show}
            onClick={() => setShow(!show)}
          >
            <AdIcon name={show ? "eyeoff" : "eye"} />
          </button>
        </span>
      </label>

      <button type="submit" disabled={pending} className="ad-btn ad-btn-primary ad-btn-block ad-btn-lg">
        {pending ? <span className="ad-spinner" aria-hidden="true" /> : null}
        {pending ? "Logging in…" : "Log in"}
      </button>
      <div role="alert" aria-live="assertive">
        {state?.error ? <p className="ad-form-error">{state.error}</p> : null}
      </div>
    </form>
  );
}