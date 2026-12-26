const PREFIX = 'hero-slot-30-', CACHE = PREFIX + '6c129d0ce3', SHELL = ["./","./game-6c129d0ce3.bin","./assets/index-BSOQoyOX.css","./manifest.webmanifest","./apple-touch-icon.png"];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  const save = (res) => { if (res.ok) { const c = res.clone(); e.waitUntil(caches.open(CACHE).then((h) => h.put(r, c))); } return res; };
  if (r.mode === 'navigate') e.respondWith(fetch(r.url, { cache: 'no-cache' }).then(save).catch(() => caches.match(r, { ignoreSearch: true }).then((m) => m || caches.match('./'))));
  else e.respondWith(caches.open(CACHE).then((c) => c.match(r)).then((m) => m || fetch(r).then(save)));
});
