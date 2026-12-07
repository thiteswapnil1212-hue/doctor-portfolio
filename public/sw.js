const CACHE_NAME = "smile-care-pages-v1";
const OFFLINE_PAGES = ["/", "/treatments", "/learning-centre"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(OFFLINE_PAGES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin || request.mode !== "navigate") return;
  const path = new URL(request.url).pathname;
  if (!OFFLINE_PAGES.includes(path)) return;
  event.respondWith(fetch(request).then((response) => {
    if (response.ok) {
      const copy = response.clone();
      void caches.open(CACHE_NAME).then((cache) => cache.put(path, copy));
    }
    return response;
  }).catch(async () => (await caches.match(path)) || Response.error()));
});
