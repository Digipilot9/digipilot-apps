/* Simple Budget App — offline service worker.
   Caches this app's single file so it opens offline after the first
   hosted visit. Only runs on https / localhost; the file:// buyer copy
   in the ZIP ignores it (service workers don't run on file://).
   v3: Excel + CSV export added (Dec 13). The old version served the cached file forever and hid updates,
   so this version refreshes the cached file in the background on
   every visit. Bump the version (v3, v4 ...) on every deploy. */
const CACHE = 'digipilot-simple-budget-v3';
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
