// Al cambiar el nombre de la caché, la PWA recibe la nueva versión.
const CACHE_NAME = 'japolearn-v5-unidad10-adjetivos-20261209';

const APP_FILES = [
  './',
  './index.html',
  './n7_practice_bank.js',
  './n7_practice.js',
  './manifest.webmanifest',
  './images/Logo.png',
  './images/1086429.jpg',
  './images/paisaje2.jpg',
  './images/wp1858921.jpg',
  './images/wp1858921.png',
  './Cancion_1.mp3'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  // El HTML se consulta primero en la red para evitar páginas antiguas en Vercel.
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put('./index.html', copy));
        }
        return response;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then(cached => cached ||
      fetch(event.request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      })
    )
  );
});
