/* NDS Admin service worker (scope: /admin)
 * Rules (security first):
 *  - Admin pages / data kabhi cache nahi hote (private hain). Sirf network se aate hain.
 *  - Offline hone par ek saaf "You're offline" page dikhta hai.
 *  - Sirf static files (JS/CSS/fonts/icons) cache hoti hain, taaki app jaldi khule.
 */
const CACHE = "nds-admin-static-v1";
const DEFAULT_URL = "/admin";
const OFFLINE_URL = "/admin-offline.html";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll([OFFLINE_URL, "/icons/icon-192.png"]))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("nds-admin-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Page open karna: hamesha network; fail ho to offline page
  if (req.mode === "navigate") {
    event.respondWith(fetch(req).catch(() => caches.match(OFFLINE_URL)));
    return;
  }

  // Hashed static files + icons/images: cache-first (fast app launch)
  const isStatic =
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname.startsWith("/images/");
  if (isStatic) {
    event.respondWith(
      caches.open(CACHE).then(async (cache) => {
        const hit = await cache.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      }),
    );
  }
});

/* ---------- Web Push ---------- */
self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = { body: event.data ? event.data.text() : "" };
  }
  const title = typeof data.title === "string" && data.title ? data.title.slice(0, 80) : "NDS Admin";
  const body = typeof data.body === "string" ? data.body.slice(0, 180) : "";
  // Sirf /admin ke andar ke links kholte hain
  const url = typeof data.url === "string" && data.url.startsWith("/admin") ? data.url : DEFAULT_URL;
  const options = {
    body,
    icon: "/icons/icon-192.png",
    badge: "/icons/badge-96.png",
    data: { url },
    vibrate: [120, 60, 120],
  };
  if (typeof data.tag === "string" && data.tag) {
    options.tag = data.tag;
    options.renotify = true;
  }
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || DEFAULT_URL;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if (client.url.indexOf("/admin") !== -1 && "focus" in client) {
          return client
            .navigate(url)
            .then((c) => (c || client).focus())
            .catch(() => client.focus());
        }
      }
      return self.clients.openWindow(url);
    }),
  );
});