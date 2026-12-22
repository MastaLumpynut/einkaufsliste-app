// Service Worker: Die App startet sofort aus dem Zwischenspeicher (auch ohne Empfang)
// und holt neue Versionen im Hintergrund. Die Listendaten laufen nicht hierüber.
const CACHE = 'einkauf-shell-v2';
const FILES = ['./', 'index.html', 'app.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
const FONTS = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('einkauf-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
async function refresh(req, old) {
  const own = new URL(req.url).origin === location.origin;
  const r = await fetch(own ? new Request(req.url, { cache: 'no-cache' }) : req);
  if (!r.ok && r.type !== 'opaque') return r;
  const c = await caches.open(CACHE);
  const fresh = r.clone();
  const changed = old && own && /\/app\.html$/.test(new URL(req.url).pathname) && (await old.text()) !== (await r.clone().text());
  await c.put(req.url, fresh);
  if (changed) (await self.clients.matchAll()).forEach(w => w.postMessage('update'));
  return r;
}
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || (url.origin !== location.origin && !FONTS.includes(url.origin))) return;
  e.respondWith((async () => {
    const hit = await (await caches.open(CACHE)).match(e.request.url, { ignoreSearch: url.origin === location.origin });
    const net = refresh(e.request, hit && hit.clone());
    if (!hit) return net;
    e.waitUntil(net.catch(() => {}));
    return hit;
  })());
});
