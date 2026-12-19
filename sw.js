const CACHE = "rifs-erp-v6";
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./","./index.html","./manifest.json","./logo.png"]))); self.skipWaiting(); });
self.addEventListener("fetch", e => { if (e.request.url.includes("script.google.com")) return; e.respondWith(fetch(e.request).catch(() => caches.match(e.request))); });