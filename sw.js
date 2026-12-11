// Al cambiar el nombre de la caché, la PWA recibe la nueva versión.
const CACHE_NAME = 'japolearn-v20-fondos';

const APP_FILES = [
  './',
  './index.html',
  './n7_practice_bank.js',
  './n7_practice.js',
  './design.js',
  './theory.css',
  './theory_data.js',
  './kana_strokes.js',
  './kana_data.js',
  './theory.js',
  './quiz_keyboard.js',
  './manifest.webmanifest',
  './images/Logo.png',
  './images/Fondo%20lluvioso.png',
  './images/Cielo%20estrellado.png',
  './images/Noche.png',
  './images/contemplativo.png',
  './images/Dia%20lluvioso.png',
  './images/Luna%201.png',
  './images/Luna%202.png',
  './images/Maravillosa.png'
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
