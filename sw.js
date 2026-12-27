/* DramaRead Offline-First Service Worker */
const CACHE_NAME = "dramaread-v1.0.0";

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./favicon.ico",
  "./css/styles.css",
  "./js/data-ch01.js",
  "./js/app.js",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/icons/favicon-32.png",
  "./assets/ch01/bg_harbor.webp",
  "./assets/ch01/bg_deck.webp",
  "./assets/ch01/cg_elba.webp",
  "./assets/ch01/bg_quay.webp",
  "./assets/ch01/edmond_neutral.webp",
  "./assets/ch01/edmond_grief.webp",
  "./assets/ch01/edmond_serious.webp",
  "./assets/ch01/edmond_tears.webp",
  "./assets/ch01/morrel_neutral.webp",
  "./assets/ch01/morrel_anxious.webp",
  "./assets/ch01/morrel_joy.webp",
  "./assets/ch01/morrel_suspicious.webp",
  "./assets/ch01/danglars_neutral.webp",
  "./assets/ch01/danglars_fawn.webp",
  "./assets/ch01/danglars_venom.webp",
  "./assets/ch01/danglars_blush.webp"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Navigation requests: network-first with offline cache fallback
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy));
          return res;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Static assets (CSS/JS/WebP/Opus/Icons): cache-first, populate on miss
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
