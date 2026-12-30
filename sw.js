// Keeps the app working offline. Online, visitors always get the newest files.
const CACHE = 'codeit-42992ddf02';
const FILES = ['/', '/app.js', '/suggest.js', '/mode.js', '/pwa.js', '/config.js', '/account.js', '/privacy.html', '/news.json', '/art.js', '/figures.js', '/checks.js', '/fullstack.js', '/engineering.js', '/business.js', '/manifest.webmanifest', '/favicon.svg', '/icons/icon-192.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

async function newest(req) { // network first; after 4 seconds use the saved copy
  const cache = await caches.open(CACHE), key = req.mode === 'navigate' ? '/' : req;
  const net = fetch(req).then(r => { if (r.ok) cache.put(key, r.clone()); return r; });
  const slow = new Promise(ok => setTimeout(ok, 4000)).then(() => cache.match(key));
  try { return (await Promise.race([net, slow])) || await net; }
  catch { return (await cache.match(key)) || Response.error(); }
}
async function saved(req) { // fonts never change: saved copy first
  const cache = await caches.open(CACHE), hit = await cache.match(req);
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok) cache.put(req, r.clone());
  return r;
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin === location.origin) e.respondWith(newest(e.request));
  else if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(saved(e.request));
});
