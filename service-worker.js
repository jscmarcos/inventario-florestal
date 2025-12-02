const CACHE_NAME = 'coleta-florestal-v1';
const URLS_TO_CACHE = [
  'coleta_florestal.html',
  'manifest.webmanifest',
  'service-worker.js'
  // se tiver CSS/JS/icone separado, colocar aqui tambem
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(URLS_TO_CACHE))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      );
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(resp => resp || fetch(event.request))
  );
});
