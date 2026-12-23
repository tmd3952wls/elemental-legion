// slot/ 전용 서비스 워커 (루트 게임 캐시는 절대 건드리지 않고 옛 slot 캐시만 정리)
const PREFIX = 'pixel-slot-rpg-', LEGACY = 'slot-balatro-', CACHE = PREFIX + '28964646b5', SHELL = ["./","./game-28964646b5.bin","./assets/index-DwKtAqyE.css","./manifest.webmanifest","./apple-touch-icon.png"];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => ((k.startsWith(PREFIX) && k !== CACHE) || k.startsWith(LEGACY))).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  const save = (res) => { if (res.ok) { const c = res.clone(); e.waitUntil(caches.open(CACHE).then((h) => h.put(r, c))); } return res; };
  if (r.mode === 'navigate') e.respondWith(fetch(r.url, { cache: 'no-cache' }).then(save).catch(() => caches.match(r, { ignoreSearch: true }).then((m) => m || caches.match('./'))));
  else e.respondWith(caches.open(CACHE).then((c) => c.match(r)).then((m) => m || fetch(r).then(save)));
});
