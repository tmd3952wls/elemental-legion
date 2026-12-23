// 이 게임 폴더(slot/) 전용. 같은 주소의 다른 게임 캐시는 건드리지 않는다.
const PREFIX = 'slot-balatro-', CACHE = PREFIX + 'd4114190c1', SHELL = ["./","./game-d4114190c1.bin","./assets/index-i5U5fAug.css","./manifest.webmanifest","./apple-touch-icon.png","./assets/battle_bg.jpg","./assets/unit_sprites.png","./assets/jokers_and_symbols.png"];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  const save = (res) => { if (res.ok) { const c = res.clone(); e.waitUntil(caches.open(CACHE).then((h) => h.put(r, c))); } return res; };
  // 문서는 항상 새 버전을 먼저 확인하고, 나머지는 캐시를 먼저 쓴다.
  if (r.mode === 'navigate') e.respondWith(fetch(r.url, { cache: 'no-cache' }).then(save).catch(() => caches.match(r, { ignoreSearch: true }).then((m) => m || caches.match('./'))));
  else e.respondWith(caches.open(CACHE).then((c) => c.match(r)).then((m) => m || fetch(r).then(save)));
});
