const PREFIX = 'hero-slot-30-', CACHE = PREFIX + 'd7c7644b84', SHELL = ["./","./art/archer.webp","./art/bolt.webp","./art/coin.webp","./art/fire.webp","./art/Galmuri-LICENSE.txt","./art/Galmuri11-Bold.woff2","./art/Galmuri11-Condensed.woff2","./art/Galmuri11.woff2","./art/heal.webp","./art/hits.webp","./art/pirate.webp","./art/power.webp","./art/proj.webp","./art/rogue.webp","./art/sky.webp","./art/stage0.webp","./art/stage1.webp","./art/stage2.webp","./art/stage3.webp","./art/stage4.webp","./art/stage5.webp","./art/ticket.webp","./art/units.webp","./art/warrior.webp","./art/water.webp","./game-d7c7644b84.bin","./assets/index-ClcC2Eix.css","./manifest.webmanifest","./apple-touch-icon.png"];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  const save = (res) => { if (res.ok) { const c = res.clone(); e.waitUntil(caches.open(CACHE).then((h) => h.put(r, c))); } return res; };
  if (r.mode === 'navigate') e.respondWith(fetch(r.url, { cache: 'no-cache' }).then(save).catch(() => caches.match(r, { ignoreSearch: true }).then((m) => m || caches.match('./'))));
  else e.respondWith(caches.open(CACHE).then((c) => c.match(r)).then((m) => m || fetch(r).then(save)));
});
