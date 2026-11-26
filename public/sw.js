/* Service worker: precaches the app shell so it works offline. The build injects the version and file list. */
const VERSION = '__VERSION__';
const CACHE = 'vocabmaster-' + VERSION;
const PRECACHE = "__PRECACHE__";

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('vocabmaster-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: false }).then((hit) => hit || fetch(e.request).catch(() => caches.match('index.html'))));
});
