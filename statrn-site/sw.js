// STAT-RN offline helper: pages you open stay readable without signal.
// Never touches checkout, downloads, or Netlify functions.
const V = 'statrn-v1';
const CORE = ['/', '/offline.html', '/favicon.svg', '/icon-192.png', '/css/site.css'];
const SKIP = /^\/(\.netlify|_blob|cart|checkout|order-complete)(\/|$)|\.(pdf|mp4|zip)$/i;
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin || SKIP.test(u.pathname)) return;
  const keep = (res) => { if (res && res.ok && res.type === 'basic') { const c = res.clone(); caches.open(V).then((ca) => ca.put(r, c)); } return res; };
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(keep).catch(() => caches.match(r, { ignoreSearch: true }).then((m) => m || caches.match('/offline.html'))));
    return;
  }
  if (/\.(css|js|woff2?|png|jpe?g|webp|svg|ico)$/i.test(u.pathname)) {
    e.respondWith(caches.match(r).then((m) => { const net = fetch(r).then(keep).catch(() => m); return m || net; }));
  }
});
