const PREFIX = 'hero-slot-30-', CACHE = PREFIX + '5ba9942d13', SHELL = ["./","./icon-192.png","./icon-512.png","./art/beasts-0.webp","./art/beasts-1.webp","./art/beasts-2.webp","./art/bgm-abyss.mp3","./art/bgm-demonlord.mp3","./art/bgm-volcano.mp3","./art/bolt.webp","./art/coin.webp","./art/combat-sfx.mp3","./art/fire.webp","./art/foley.mp3","./art/Galmuri-LICENSE.txt","./art/Galmuri11-Bold.woff2","./art/Galmuri11-Condensed.woff2","./art/Galmuri11.woff2","./art/heal.webp","./art/hits.webp","./art/march-arena0.webp","./art/march-arena1.webp","./art/march-arena2.webp","./art/march-arena3.webp","./art/march-arena4.webp","./art/march-arena5.webp","./art/march-badge0.webp","./art/march-badge1.webp","./art/march-crown.webp","./art/march-final.webp","./art/march-flags.webp","./art/march-land0.webp","./art/march-land1.webp","./art/march-land2.webp","./art/march-land3.webp","./art/march-map0.webp","./art/march-world0.webp","./art/march-world1.webp","./art/march-world2.webp","./art/night-market.mp3","./art/pixelfx-LICENSE.txt","./art/power.webp","./art/proj.webp","./art/sky.webp","./art/stage0.webp","./art/stage1.webp","./art/stage2.webp","./art/stage3.webp","./art/stage4.webp","./art/stage5.webp","./art/stage6.webp","./art/stage7.webp","./art/stage8.webp","./art/stage9.webp","./art/star-aegis.webp","./art/star-blood.webp","./art/star-bolt.webp","./art/star-charge.webp","./art/star-cleave.webp","./art/star-crit.webp","./art/star-cut.webp","./art/star-dissolve.webp","./art/star-eclipse.webp","./art/star-flame.webp","./art/star-frost.webp","./art/star-gun.webp","./art/star-heavy.webp","./art/star-judgment.webp","./art/star-knife.webp","./art/star-loot.webp","./art/star-lotus.webp","./art/star-orb.webp","./art/star-parry.webp","./art/star-quake.webp","./art/star-rail.webp","./art/star-rose.webp","./art/star-saw.webp","./art/star-shade.webp","./art/star-sol.webp","./art/star-tempest.webp","./art/star-volley.webp","./art/starfall.mp3","./art/talismans.webp","./art/ticket.webp","./art/vow-faces.webp","./art/vow-gates.webp","./art/vow-ghosts.webp","./art/vow-gifts.webp","./art/vow-heroes1.webp","./art/vow-heroes2.webp","./art/vow-heroes3.webp","./art/vow-night.webp","./art/vow-raiders.webp","./art/vow-spirits.webp","./art/water.webp","./game-5ba9942d13.bin","./assets/index-B_XnmX69.css","./manifest.webmanifest","./apple-touch-icon.png"];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  // Only the install step writes the shell. Never cache partial audio responses
  // or mix a new index with an older build if an update was interrupted.
  const cached = (path) => caches.open(CACHE).then(cache => cache.match(path,{ignoreSearch:true}));
  async function asset() {
    const res = await cached(r);
    if(!res) return fetch(r);
    const range = r.headers.get('Range');
    if(!range || !range.startsWith('bytes=')) return res;
    const parts = range.slice(6).split('-');
    const data = await res.arrayBuffer();
    const size = data.byteLength;
    const start = parts[0] ? Number(parts[0]) : Math.max(0, size - Number(parts[1]));
    const end = parts[0] && parts[1] ? Math.min(size-1, Number(parts[1])) : size-1;
    if(parts.length!==2 || !Number.isInteger(start) || !Number.isInteger(end) || start < 0 || start>end || start>=size)
      return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
    return new Response(data.slice(start,end+1),{status:206,headers:{
      'Content-Type':res.headers.get('Content-Type') || 'application/octet-stream',
      'Accept-Ranges':'bytes','Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+size
    }});
  }
  if (r.mode === 'navigate') e.respondWith(fetch(r,{cache:'no-cache'}).then(res => res.ok ? res : cached('./')).catch(() => cached('./')));
  else e.respondWith(asset());
});
