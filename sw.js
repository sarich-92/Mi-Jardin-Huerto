const CACHE_NAME = 'mi-jardin-shell-v4-20261128';
const BASE = self.registration.scope;
const SHELL = [
  new URL('./', BASE).href,
  new URL('./index.html', BASE).href,
  new URL('./manifest.json', BASE).href,
  new URL('./icon-180.png', BASE).href,
  new URL('./icon-192.png', BASE).href,
  new URL('./icon-512.png', BASE).href
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('mi-jardin-') && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navegación: prioriza siempre la versión publicada más reciente.
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(response => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(new URL('./index.html', BASE).href, copy));
      return response;
    }).catch(() => caches.match(new URL('./index.html', BASE).href).then(cached => cached || caches.match(new URL('./', BASE).href))));
    return;
  }

  // Recursos locales: caché primero para acelerar iconos y manifiesto.
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
    }
    return response;
  })));
});
