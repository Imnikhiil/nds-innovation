"use client";

import { createPortal } from "react-dom";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

// Halka vibration (Android) — native app jaisa "tap" feel
export function haptic(ms: number | number[] = 8) {
  try {
    navigator.vibrate?.(ms);
  } catch {
    /* ignore */
  }
}

type ConfirmOpts = { title: string; message?: string; confirmLabel?: string; danger?: boolean };
type Ui = {
  toast: (message: string, tone?: "ok" | "error") => void;
  confirm: (opts: ConfirmOpts) => Promise<boolean>;
};

const Ctx = createContext<Ui | null>(null);

// Toast / bottom-sheet app ke upar (z-index) dikhne chahiye. Appbar ke andar se (backdrop-filter ki wajah se)
// position:fixed toot jaata hai, isliye overlay hamesha body mein portal hota hai.
export function OverlayPortal({ children }: { children: ReactNode }) {
  return createPortal(<div className="ad-overlay-layer">{children}</div>, document.body);
}

export function useAdminUi(): Ui {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAdminUi must be used inside AdminUiProvider");
  return v;
}

// Toast (neeche chhota message) + bottom-sheet confirm (native dialog ki jagah)
export function AdminUiProvider({ children }: { children: ReactNode }) {
  const [toastState, setToast] = useState<{ id: number; message: string; tone: "ok" | "error" } | null>(null);
  const [sheet, setSheet] = useState<{ opts: ConfirmOpts; resolve: (v: boolean) => void } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const counter = useRef(0);

  const toast = useCallback((message: string, tone: "ok" | "error" = "ok") => {
    clearTimeout(timer.current);
    counter.current += 1;
    setToast({ id: counter.current, message, tone });
    if (tone === "error") haptic([20, 40, 20]);
    timer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const confirm = useCallback(
    (opts: ConfirmOpts) => new Promise<boolean>((resolve) => setSheet({ opts, resolve })),
    [],
  );

  const close = useCallback(
    (value: boolean) => {
      sheet?.resolve(value);
      setSheet(null);
    },
    [sheet],
  );

  useEffect(() => {
    if (!sheet) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheet, close]);

  const value = useMemo(() => ({ toast, confirm }), [toast, confirm]);

  return (
    <Ctx.Provider value={value}>
      {children}

      <div className="ad-overlay-layer">
      <div className="ad-toast-wrap" aria-live="polite" role="status">
        {toastState ? (
          <div key={toastState.id} className={`ad-toast ad-toast-${toastState.tone}`}>
            {toastState.message}
          </div>
        ) : null}
      </div>

      {sheet ? (
        <div className="ad-sheet-backdrop" onClick={() => close(false)}>
          <div
            className="ad-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ad-sheet-title"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="ad-sheet-grab" aria-hidden="true" />
            <h2 id="ad-sheet-title">{sheet.opts.title}</h2>
            {sheet.opts.message ? <p>{sheet.opts.message}</p> : null}
            <div className="ad-sheet-actions">
              <button type="button" className="ad-btn ad-btn-ghost" autoFocus onClick={() => close(false)}>
                Cancel
              </button>
              <button
                type="button"
                className={`ad-btn ${sheet.opts.danger ? "ad-btn-danger" : "ad-btn-primary"}`}
                onClick={() => close(true)}
              >
                {sheet.opts.confirmLabel ?? "Confirm"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
      </div>
    </Ctx.Provider>
  );
}