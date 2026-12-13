"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { startTransition, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { logout } from "@/app/admin/actions";
import { AdIcon, type AdIconName } from "./icons";
import NotificationsButton from "./NotificationsButton";
import { AdminUiProvider, haptic, useAdminUi } from "./ui";

const TABS: { href: string; label: string; icon: AdIconName }[] = [
  { href: "/admin", label: "Leads", icon: "inbox" },
  { href: "/admin/testimonials", label: "Reviews", icon: "star" },
  { href: "/admin/subscribers", label: "Subscribers", icon: "mail" },
];

const PULL_MAX = 110;
const PULL_TRIGGER = 64;
const INSTALL_DISMISS_KEY = "nds-admin-install-dismissed";

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

const isActive = (href: string, path: string) => (href === "/admin" ? path === "/admin" : path.startsWith(href));

function subscribeOnline(cb: () => void) {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
}

export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // Service worker (sirf production mein) — /admin ke liye
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/admin-sw.js", { scope: "/admin" }).catch(() => {});
  }, []);

  if (pathname.startsWith("/admin/login")) {
    return (
      <AdminUiProvider>
        <div className="ad-root ad-root-login">{children}</div>
      </AdminUiProvider>
    );
  }

  return (
    <AdminUiProvider>
      <ShellInner pathname={pathname}>{children}</ShellInner>
    </AdminUiProvider>
  );
}

function ShellInner({ pathname, children }: { pathname: string; children: ReactNode }) {
  const router = useRouter();
  const { confirm } = useAdminUi();
  const online = useSyncExternalStore(subscribeOnline, () => navigator.onLine, () => true);

  const [pending, setPending] = useState<string | null>(null);
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setPending(null);
  }
  const current = pending ?? pathname;
  const activeTab = TABS.find((t) => isActive(t.href, current));
  const title = activeTab?.label ?? "Admin";

  // ---- pull to refresh ----
  const scrollRef = useRef<HTMLDivElement>(null);
  const startY = useRef<number | null>(null);
  const armed = useRef(false);
  const [pull, setPull] = useState(0);
  const [spinning, setSpinning] = useState(false);

  const doRefresh = () => {
    haptic(12);
    setSpinning(true);
    startTransition(() => router.refresh());
    setTimeout(() => setSpinning(false), 900);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    const atTop = (scrollRef.current?.scrollTop ?? 1) <= 0;
    startY.current = atTop && !spinning ? e.touches[0].clientY : null;
    armed.current = false;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (startY.current == null) return;
    const dy = e.touches[0].clientY - startY.current;
    if (dy <= 0) {
      if (pull !== 0) setPull(0);
      return;
    }
    const damped = Math.min(PULL_MAX, dy * 0.5);
    setPull(damped);
    if (damped >= PULL_TRIGGER && !armed.current) {
      armed.current = true;
      haptic(10);
    } else if (damped < PULL_TRIGGER) {
      armed.current = false;
    }
  };
  const onTouchEnd = () => {
    if (startY.current == null) return;
    startY.current = null;
    if (armed.current) doRefresh();
    armed.current = false;
    setPull(0);
  };

  // ---- keyboard khulne par tab bar chhupao ----
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    const isField = (t: EventTarget | null) =>
      t instanceof HTMLElement && ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName);
    const onIn = (e: FocusEvent) => {
      if (isField(e.target)) setTyping(true);
    };
    const onOut = () => setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  // ---- install banner (Android Chrome) ----
  const [installEvt, setInstallEvt] = useState<InstallEvent | null>(null);
  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      try {
        if (localStorage.getItem(INSTALL_DISMISS_KEY)) return;
      } catch {
        /* ignore */
      }
      setInstallEvt(e as InstallEvent);
    };
    const onInstalled = () => setInstallEvt(null);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = async () => {
    if (!installEvt) return;
    haptic(10);
    await installEvt.prompt();
    setInstallEvt(null);
  };
  const dismissInstall = () => {
    try {
      localStorage.setItem(INSTALL_DISMISS_KEY, "1");
    } catch {
      /* ignore */
    }
    setInstallEvt(null);
  };

  const onLogout = async () => {
    haptic(8);
    const ok = await confirm({
      title: "Log out?",
      message: "You'll need your email and password to get back in.",
      confirmLabel: "Log out",
      danger: true,
    });
    if (ok) startTransition(() => logout());
  };

  const refreshing = spinning;
  const ptrStyle = refreshing
    ? undefined
    : { opacity: Math.min(1, pull / PULL_TRIGGER), transform: `translate3d(0, ${pull - 44}px, 0) rotate(${pull * 4}deg)` };

  return (
    <div className={`ad-root${typing ? " is-typing" : ""}`}>
      <header className="ad-appbar">
        <div className="ad-appbar-brand">
          <Image src="/images/nds-logo-square.png" alt="" width={30} height={30} priority />
          <h1>{title}</h1>
        </div>
        <div className="ad-appbar-actions">
          <NotificationsButton />
          <button type="button" className={`ad-icon-btn${refreshing ? " is-spinning" : ""}`} aria-label="Refresh" onClick={doRefresh}>
            <AdIcon name="refresh" />
          </button>
          <button type="button" className="ad-icon-btn" aria-label="Log out" onClick={onLogout}>
            <AdIcon name="logout" />
          </button>
        </div>
      </header>

      {!online ? (
        <div className="ad-offline" role="status">
          You&apos;re offline — changes won&apos;t save until you reconnect.
        </div>
      ) : null}

      <div className="ad-main">
        <div className={`ad-ptr${refreshing ? " is-refreshing" : ""}`} style={ptrStyle} aria-hidden="true">
          <AdIcon name="refresh" />
        </div>
        <div
          ref={scrollRef}
          className="ad-scroll"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
        >
          <div
            className={`ad-content${pull === 0 ? " is-released" : ""}`}
            style={pull ? { transform: `translate3d(0, ${pull}px, 0)` } : undefined}
          >
            {installEvt ? (
              <div className="ad-card ad-install">
                <span className="ad-install-ico">
                  <AdIcon name="download" />
                </span>
                <div className="ad-install-text">
                  <strong>Install NDS Admin</strong>
                  <span>Open it from your home screen, full-screen like a real app.</span>
                </div>
                <div className="ad-install-actions">
                  <button type="button" className="ad-btn ad-btn-primary ad-btn-sm" onClick={install}>
                    Install
                  </button>
                  <button type="button" className="ad-btn ad-btn-ghost ad-btn-sm" onClick={dismissInstall}>
                    Later
                  </button>
                </div>
              </div>
            ) : null}
            <div key={pathname} className="ad-page">
              {children}
            </div>
          </div>
        </div>
      </div>

      <nav className="ad-tabbar" aria-label="Admin sections">
        {TABS.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="ad-tab"
            aria-current={isActive(t.href, current) ? "page" : undefined}
            onClick={() => {
              haptic(6);
              setPending(t.href);
            }}
          >
            <span className="ad-tab-ico">
              <AdIcon name={t.icon} />
            </span>
            {t.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}