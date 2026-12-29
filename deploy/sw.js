/* HelperCove v2 offline service worker (Cloudflare Pages deploy).
   Same-origin only. Caches the app shell, site pages and light P0 tools at install;
   other same-origin pages and assets are cached on first use.
   Never caches model files under /models/ or any cross-origin request. */
const VERSION = "__VERSION__";
const PRECACHE = __PRECACHE__;
const CACHE = "hc-v2-" + VERSION;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("hc-v2-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/models/") || url.pathname.startsWith("/dist/models/")) return;
  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => {
        if (req.mode === "navigate") {
          return caches.match("/").then((home) => home || caches.match("/index.html")).then((home) => home || Response.error());
        }
        return Response.error();
      });
    })
  );
});
