/* Divine Home India service worker: makes the site installable and usable on weak mobile networks.
   - Pages: network first, cached copy if offline, then /offline.html.
   - Built JS/CSS (/assets) and photos (/images): cache first, refreshed in the background.
   - /catalogue.json: network first so the product list is fresh but still opens offline.
   - Never touches /admin, the API (other origin), analytics, sitemaps or non-GET requests. */
const VERSION = 'dhi-v1';
const PAGES = `${VERSION}-pages`;
const STATIC = `${VERSION}-static`;
const IMAGES = `${VERSION}-images`;
const PRECACHE = ['/', '/collections', '/cart', '/wholesale', '/offline.html', '/catalogue.json', '/icon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(PAGES)
      .then((c) => Promise.allSettled(PRECACHE.map((u) => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const trim = async (name, max) => {
  const c = await caches.open(name);
  const keys = await c.keys();
  if (keys.length > max) await Promise.all(keys.slice(0, keys.length - max).map((k) => c.delete(k)));
};

const networkFirst = async (req, cacheName, fallback) => {
  const c = await caches.open(cacheName);
  try {
    const res = await fetch(req);
    if (res.ok) c.put(req, res.clone());
    return res;
  } catch {
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    if (fallback) return (await c.match(fallback)) || Response.error();
    return Response.error();
  }
};

const cacheFirst = async (req, cacheName, max) => {
  const c = await caches.open(cacheName);
  const hit = await c.match(req);
  const refresh = fetch(req).then((res) => {
    if (res.ok) { c.put(req, res.clone()); if (max) trim(cacheName, max); }
    return res;
  }).catch(() => null);
  return hit || (await refresh) || Response.error();
};

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/admin') || url.pathname === '/sw.js' || url.pathname.endsWith('.xml')) return;

  if (req.mode === 'navigate') {
    e.respondWith(networkFirst(req, PAGES, '/offline.html'));
  } else if (url.pathname === '/catalogue.json') {
    e.respondWith(networkFirst(req, PAGES));
  } else if (url.pathname.startsWith('/assets/')) {
    e.respondWith(cacheFirst(req, STATIC, 80));
  } else if (url.pathname.startsWith('/images/') || /\.(png|webp|jpg|jpeg|svg|ico)$/.test(url.pathname)) {
    e.respondWith(cacheFirst(req, IMAGES, 250));
  }
});
