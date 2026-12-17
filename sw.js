const CACHE = 'rossko-v1';
const ASSETS = [
  './',
  './index.html',
  './version.json',
  './manifest.webmanifest',
  './icon.svg',
  './apple-touch-icon.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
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
  const url = new URL(e.request.url);
  // version.json всегда берём из сети — это маркер обновлений
  if (url.pathname.endsWith('/version.json')) return;

  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(e.request).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      }).catch(() => cached); // нет сети — отдаём из кэша
      return cached || network;
    })
  );
});

// команда «стереть кэш» со страницы — после согласия на обновление
self.addEventListener('message', (e) => {
  if (e.data && e.data.cmd === 'update-cache') {
    e.waitUntil(
      caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
    );
  }
});
