"use client";

import { useEffect, useState } from "react";
import { removePushSubscription, savePushSubscription, sendTestPush } from "@/app/admin/push-actions";
import { AdIcon } from "./icons";
import { OverlayPortal, haptic, useAdminUi } from "./ui";

type State = "loading" | "on" | "off" | "denied" | "unsupported" | "not-configured" | "dev";

const VAPID = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;

function keyToUint8(b64: string) {
  const pad = "=".repeat((4 - (b64.length % 4)) % 4);
  const raw = atob((b64 + pad).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

const COPY: Record<State, string> = {
  loading: "Checking…",
  on: "You'll get an alert on this device whenever a new lead or review arrives — even when the app is closed.",
  off: "Turn on alerts to get a notification the moment a new lead or review arrives.",
  denied: "Notifications are blocked for this app. Allow them in your phone's Settings → Apps → NDS Admin → Notifications, then come back.",
  unsupported: "This browser can't show push notifications. On iPhone, add the app to your Home Screen first (Share → Add to Home Screen), then open it from there.",
  "not-configured": "Push keys aren't set on the server yet (NEXT_PUBLIC_VAPID_PUBLIC_KEY / VAPID_PRIVATE_KEY).",
  dev: "Notifications work only on the deployed site (production), not in local dev.",
};

export default function NotificationsButton() {
  const { toast } = useAdminUi();
  const [state, setState] = useState<State>("loading");
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const set = (s: State) => {
      if (!cancelled) setState(s);
    };
    (async () => {
      if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) return set("unsupported");
      if (!VAPID) return set("not-configured");
      if (process.env.NODE_ENV !== "production") return set("dev");
      if (Notification.permission === "denied") return set("denied");
      const reg = await navigator.serviceWorker.getRegistration("/admin");
      const sub = await reg?.pushManager.getSubscription();
      set(sub && Notification.permission === "granted" ? "on" : "off");
    })().catch(() => set("unsupported"));
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const enable = async () => {
    if (!VAPID) return;
    setBusy(true);
    try {
      const perm = await Notification.requestPermission();
      if (perm !== "granted") {
        setState(perm === "denied" ? "denied" : "off");
        return;
      }
      const reg =
        (await navigator.serviceWorker.getRegistration("/admin")) ??
        (await navigator.serviceWorker.register("/admin-sw.js", { scope: "/admin" }));
      await navigator.serviceWorker.ready;
      const sub =
        (await reg.pushManager.getSubscription()) ??
        (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyToUint8(VAPID) }));
      const json = sub.toJSON();
      const res = await savePushSubscription({
        endpoint: json.endpoint ?? sub.endpoint,
        keys: { p256dh: json.keys?.p256dh ?? "", auth: json.keys?.auth ?? "" },
      });
      if (!res.ok) {
        await sub.unsubscribe();
        toast(res.error, "error");
        return;
      }
      setState("on");
      haptic(12);
      toast("Notifications turned on");
    } catch {
      toast("Couldn't turn on notifications", "error");
    } finally {
      setBusy(false);
    }
  };

  const disable = async () => {
    setBusy(true);
    try {
      const reg = await navigator.serviceWorker.getRegistration("/admin");
      const sub = await reg?.pushManager.getSubscription();
      if (sub) {
        await removePushSubscription(sub.endpoint);
        await sub.unsubscribe();
      }
      setState("off");
      toast("Notifications turned off");
    } catch {
      toast("Couldn't turn off notifications", "error");
    } finally {
      setBusy(false);
    }
  };

  const test = async () => {
    setBusy(true);
    try {
      const r = await sendTestPush();
      if (r.ok) toast(`Test sent to ${r.sent} device${r.sent === 1 ? "" : "s"}`);
      else toast(r.error ?? "Test failed", "error");
    } catch {
      toast("Test failed", "error");
    } finally {
      setBusy(false);
    }
  };

  const canToggle = state === "on" || state === "off";

  return (
    <>
      <button
        type="button"
        className={`ad-icon-btn ad-bell${state === "on" ? " is-on" : ""}`}
        aria-label="Notifications"
        onClick={() => {
          haptic(6);
          setOpen(true);
        }}
      >
        <AdIcon name="bell" />
      </button>

      {open ? (
        <OverlayPortal>
        <div className="ad-sheet-backdrop" onClick={() => setOpen(false)}>
          <div className="ad-sheet" role="dialog" aria-modal="true" aria-labelledby="ad-notif-title" onClick={(e) => e.stopPropagation()}>
            <span className="ad-sheet-grab" aria-hidden="true" />
            <h2 id="ad-notif-title">Instant alerts</h2>
            <p>{COPY[state]}</p>
            {state === "on" || state === "off" ? (
              <span className={`ad-status${state === "on" ? " is-on" : ""}`}>{state === "on" ? "On for this device" : "Off"}</span>
            ) : null}

            <div className="ad-sheet-stack">
              {state === "off" ? (
                <button type="button" className="ad-btn ad-btn-primary ad-btn-block" disabled={busy} onClick={enable}>
                  {busy ? "Turning on…" : "Turn on notifications"}
                </button>
              ) : null}
              {state === "on" ? (
                <>
                  <button type="button" className="ad-btn ad-btn-secondary ad-btn-block" disabled={busy} onClick={test}>
                    Send a test notification
                  </button>
                  <button type="button" className="ad-btn ad-btn-ghost ad-btn-block" disabled={busy} onClick={disable}>
                    Turn off on this device
                  </button>
                </>
              ) : null}
              {!canToggle ? (
                <button type="button" className="ad-btn ad-btn-ghost ad-btn-block" onClick={() => setOpen(false)}>
                  Got it
                </button>
              ) : (
                <button type="button" className="ad-btn ad-btn-ghost ad-btn-block" onClick={() => setOpen(false)}>
                  Close
                </button>
              )}
            </div>
          </div>
        </div>
        </OverlayPortal>
      ) : null}
    </>
  );
}