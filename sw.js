/* Markiva — Offline-First Service Worker
 * Pre-caches the entire app shell, Easy English curriculum, auth gate,
 * and all 14 heritage illustrations/SVGs so Markiva works 100% offline.
 */

const CACHE_NAME = "markiva-offline-v1";

const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./data.js",
  "./auth.js",
  "./app.js",
  "./manifest.json",
  "./assets/images/taj-mahal.jpg",
  "./assets/images/brihadeeswarar-temple.svg",
  "./assets/images/great-pyramid.svg",
  "./assets/images/petra.jpg",
  "./assets/images/colosseum.svg",
  "./assets/images/parthenon.svg",
  "./assets/images/machu-picchu.jpg",
  "./assets/images/chichen-itza.svg",
  "./assets/images/great-wall.jpg",
  "./assets/images/himeji-castle.jpg",
  "./assets/images/angkor-wat.svg",
  "./assets/images/djenne-mosque.jpg",
  "./assets/images/scan-bookmark-art.svg",
  "./assets/images/silk-road-bookmark.svg",
  "./assets/images/markiva-logo.jpg",
  "./assets/images/tb-charbagh-garden.svg",
  "./assets/images/tb-interlocking-stone.svg",
  "./assets/images/tb-water-pipes.svg",
  "./assets/images/tb-roman-arches.svg",
  "./assets/images/tb-entasis-curve.svg",
  "./assets/images/tb-terrace-drainage.svg",
  "./assets/images/tb-solar-steps.svg",
  "./assets/images/tb-adobe-cooling.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
