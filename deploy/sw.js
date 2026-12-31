/* HelperCove v2 offline service worker (Cloudflare Pages deploy).
   Same-origin only. Caches the app shell, site pages and light P0 tools at install;
   other same-origin pages and assets are cached on first use.
   Never caches model files under /models/, sealed downloads under /dist/, or any cross-origin request. */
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

/* Pages are cached at their clean address. An old link such as /tip-calculator.html?x=1 must find /tip-calculator. */
function cleanPath(pathname) {
  const path = pathname.replace(/\.html$/, "").replace(/\/index$/, "/");
  return path.length > 1 ? path.replace(/\/$/, "") : "/";
}

const NOT_SAVED = '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
  '<title>You are offline - HelperCove</title><body style="font:1rem/1.55 system-ui,sans-serif;max-width:60ch;margin:2rem auto;padding:0 16px">' +
  '<h1>You are offline</h1><p>This page is not saved on your device yet. Connect to the internet and open it once. After that it works offline.</p>' +
  '<p><a href="/">Go to the HelperCove home page</a></p></body></html>';

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/models/") || url.pathname.startsWith("/dist/")) return;
  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok && res.type === "basic" && !res.redirected && !url.search) {
          const copy = res.clone();
          event.waitUntil(caches.open(CACHE).then((cache) => cache.put(req, copy)));
        }
        return res;
      }).catch(() => {
        if (req.mode !== "navigate") return Response.error();
        return caches.match(cleanPath(url.pathname)).then((page) => page ||
          new Response(NOT_SAVED, { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } }));
      });
    })
  );
});
