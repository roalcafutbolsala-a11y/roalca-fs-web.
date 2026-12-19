
const CACHE_NAME = "roalca-fs-v2";

const APP_FILES = [
  "/",
  "/index.html",
  "/styles.css",
  "/manual-mvp.css",
  "/script.js",
  "/data.js",
  "/manifest.json",
  "/escudo-roalca.png"
];

// Instalar la nueva versión
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

// Activar y eliminar cachés antiguas
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(key =>
              key.startsWith("roalca-fs-") &&
              key !== CACHE_NAME
            )
            .map(key => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Buscar siempre primero la versión de internet
self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    try {
      const response = await fetch(request, {
        cache: "no-cache"
      });

      if (response.ok && response.type === "basic") {
        await cache.put(request, response.clone());
      }

      return response;

    } catch (error) {
      const cached = await cache.match(request);

      if (cached) return cached;

      if (request.mode === "navigate") {
        return await cache.match("/index.html") ||
          new Response("Sin conexión", {
            status: 503
          });
      }

      return new Response("Sin conexión", {
        status: 503
      });
    }
  })());
});
