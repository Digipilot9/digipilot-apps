/* Reseller Profit Tracker App — offline service worker.
   Caches this app's single file so it opens offline after the first
   hosted visit. Only runs on https / localhost; the file:// buyer copy
   in the ZIP ignores it (service workers don't run on file://).
   v1: first release (Dec 21). Stale-while-revalidate: this visit is
   served instantly from cache, the next visit gets the newest file.
   v2: negative currency fix (Dec 23) — money() now formats -$76.00.
   Bump the version (v1, v2 ...) on every deploy. */
const CACHE = 'digipilot-reseller-profit-v2';
const FILES = ['./', './index.html'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  // Refresh the cached file in the background: this visit is served
  // instantly from cache, the next visit gets the newest file.
  const refresh = fetch(e.request).then((res) => {
    if (!res || !res.ok) return;
    const copy = res.clone();
    return caches.open(CACHE).then((c) => c.put(e.request, copy));
  }).catch(() => {});
  e.waitUntil(refresh);
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(e.request).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
