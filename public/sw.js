/* BodyCalcPro service worker: offline calculators, no user data. */
const VERSION = "bodycalcpro-v1";
const PRECACHE = [
  "/",
  "/calculators/",
  "/categories/calorie-metabolism/",
  "/categories/weight-body/",
  "/categories/fasting-keto/",
  "/categories/sleep-recovery/",
  "/categories/blood-sugar-longevity/",
  "/calculators/tdee/",
  "/calculators/bmi/",
  "/calculators/body-fat-navy/",
  "/calculators/macro-split/",
  "/calculators/fasting-16-8/",
  "/calculators/keto-macro/",
  "/calculators/sleep-cycle/",
  "/calculators/caffeine-half-life/",
  "/calculators/water-intake/",
  "/calculators/heart-rate-zones/",
  "/calculators/a1c-eag/",
  "/about/",
  "/contact/",
  "/privacy/",
  "/terms/",
  "/disclaimer/",
  "/manifest.webmanifest",
  "/icon.svg",
  "/icons/icon-192.png",
  "/og.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(VERSION)
      .then((cache) => Promise.all(PRECACHE.map((url) => cache.add(url).catch(() => undefined))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Pages: network first, cached copy when offline.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(VERSION).then((cache) => cache.put(request, copy)).catch(() => undefined);
          return response;
        })
        .catch(() =>
          caches
            .match(request)
            .then((cached) => cached || caches.match("/"))
            .then((cached) => cached || Response.error()),
        ),
    );
    return;
  }

  // Static assets: cache first, fill in the background.
  event.respondWith(
    caches.match(request).then(
      (cached) =>
        cached ||
        fetch(request).then((response) => {
          if (response.ok && response.type === "basic") {
            const copy = response.clone();
            caches.open(VERSION).then((cache) => cache.put(request, copy)).catch(() => undefined);
          }
          return response;
        }),
    ),
  );
});
