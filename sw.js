const CACHE_NAME = 'olympus-pwa-shell-6.5.0';
const SHELL_ASSETS = ['./', './index.html', './manifest.webmanifest', './apple-touch-icon.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(SHELL_ASSETS)).catch(() => {}));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const req = event.request;
  const url = new URL(req.url);
  // 페이지 문서(index.html·manifest)는 브라우저 HTTP 캐시(GitHub Pages max-age=600)를 건너뛰고 서버에 다시 확인한다.
  // 그러지 않으면 배포 직후 10분 동안 옛 index.html 이 지워진 옛 Build/*.data 를 불러 404 로 멈춘다(v4.2.1 라이브 확인).
  const isDoc = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html') || url.pathname.endsWith('.webmanifest');
  const net = isDoc ? fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(req);
  event.respondWith(net.catch(() => caches.match(req)));
});
