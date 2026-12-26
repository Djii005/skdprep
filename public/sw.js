/* SKDPrep service worker.
 *
 * Strategi:
 * - Navigasi (HTML): network-first, fallback ke index ter-cache saat offline.
 *   Ini yang mencegah versi basi: deploy baru langsung terambil saat online.
 * - Aset same-origin (JS/CSS/gambar ber-hash): stale-while-revalidate.
 *   Nama file ber-hash dari Vite membuat cache lama tidak pernah salah pakai.
 *
 * Semua URL relatif terhadap scope SW, jadi jalan di root (Vercel/Cloudflare)
 * maupun subpath GitHub Pages (/skdprep/).
 *
 * Naikkan CACHE_VERSION setiap mengubah file ini atau daftar precache;
 * cache lama otomatis dihapus saat activate.
 */
const CACHE_VERSION = 'v1';
const CACHE_NAME = `skdprep-${CACHE_VERSION}`;

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.svg',
  './icon-192.png',
  './icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navigasi: network-first agar deploy baru tidak tertahan cache,
  // offline fallback ke app shell.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          return response;
        })
        .catch(() => caches.match('./index.html').then((cached) => cached || caches.match('./'))),
    );
    return;
  }

  // Aset statis: stale-while-revalidate.
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});
