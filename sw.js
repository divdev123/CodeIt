// Keeps the app working offline. Online, visitors always get the newest files.
const CACHE = 'codeit-1e44a62b99';
const MINE = 'codeit-mine'; // this person's next step, for reminders. Kept between versions
importScripts('/config.js');
const FILES = ['/', '/app.js', '/suggest.js', '/landing.js', '/mode.js', '/pwa.js', '/config.js', '/account.js', '/privacy.html', '/news.json', '/notify.js', '/art.js', '/figures.js', '/checks.js', '/fullstack.js', '/engineering.js', '/business.js', '/manifest.webmanifest', '/favicon.svg', '/icons/icon-192.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== MINE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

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

// A notification arrived, even with the app closed. It carries no words: ask which kind it is, then find them here.
const pick = a => a[Math.floor(Math.random() * a.length)];
self.addEventListener('push', e => e.waitUntil((async () => {
  let kind = 'reminder', title, body, tag = 'codeit-reminder';
  try {
    const sub = await self.registration.pushManager.getSubscription();
    const r = await fetch(CODEIT.url + '/rest/v1/rpc/push_kind', { method: 'POST', headers: { apikey: CODEIT.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ address: sub.endpoint }) });
    if (r.ok) kind = await r.json();
  } catch { /* offline: treat it as a reminder */ }
  if (kind === 'news') try { body = (await (await fetch('/news.json', { cache: 'no-store' })).json()).new; title = 'New in CodeIt'; tag = 'codeit-update'; } catch { /* use the reminder words */ }
  if (!body) {
    const next = await (await caches.open(MINE)).match('/next').then(r => r && r.json()).catch(() => null);
    title = pick(['Ready for your next step?', 'Got ten minutes to build?', 'Pick up where you left off']);
    body = next ? `Next up: ${next.title}. It is worth ${next.xp} XP.` : 'Your next step in CodeIt is waiting.';
  }
  await self.registration.showNotification(title, { body, icon: '/icons/icon-192.png', badge: '/icons/badge-96.png', tag });
  await self.registration.update().catch(() => {});
})()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(all => all.length ? all[0].focus() : self.clients.openWindow('/')));
});
