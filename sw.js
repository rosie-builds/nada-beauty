const CACHE = "nada-v10";
const SHELL = ["/", "/index.html", "/assets/css/app.css", "/assets/js/app.js", "/assets/js/store.js", "/assets/js/art.js", "/assets/js/photo.js", "/assets/js/data/photos.js",
  "/assets/js/ui/components.js", "/assets/js/ui/home.js", "/assets/js/ui/shop.js", "/assets/js/ui/product.js",
  "/assets/js/ui/cart.js", "/assets/js/ui/account.js", "/assets/js/ui/admin.js", "/assets/js/ui/state.js",
  "/assets/js/data/catalog.js", "/assets/js/data/catalog2.js", "/assets/js/data/i18n.js", "/assets/js/data/index.js",
  "/manifest.webmanifest", "/icons/icon-192.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).catch(() => caches.match("/index.html")));
    return;
  }
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
