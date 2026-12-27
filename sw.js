/* DramaRead Offline-First Service Worker (Ch.01 + Ch.02 + Ch.03 + Portrait + Settings + SyncFix) */
const CACHE_NAME = "dramaread-v1.3.2";

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./favicon.ico",
  "./css/styles.css",
  "./js/data-ch01.js",
  "./js/data-ch02.js",
  "./js/data-ch03.js",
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
  "./assets/ch01/danglars_blush.webp",
  "./assets/ch02/bg_meilhan_room.webp",
  "./assets/ch02/cg_coins_table.webp",
  "./assets/ch02/bg_reserve_tavern.webp",
  "./assets/ch02/father_neutral.webp",
  "./assets/ch02/father_weak.webp",
  "./assets/ch02/father_joy.webp",
  "./assets/ch02/caderousse_neutral.webp",
  "./assets/ch02/caderousse_greedy.webp",
  "./assets/ch02/caderousse_sneer.webp",
  "./assets/ch02/caderousse_angry.webp",
  "./assets/ch03/bg_catalan_cottage.webp",
  "./assets/ch03/cg_sunlit_reunion.webp",
  "./assets/ch03/bg_arbor_conspiracy.webp",
  "./assets/ch03/mercedes_neutral.webp",
  "./assets/ch03/mercedes_tender.webp",
  "./assets/ch03/mercedes_firm.webp",
  "./assets/ch03/mercedes_joy.webp",
  "./assets/ch03/fernand_neutral.webp",
  "./assets/ch03/fernand_pleading.webp",
  "./assets/ch03/fernand_jealous.webp",
  "./assets/ch03/fernand_dark.webp"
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
