
const CACHE = 'nathy-ai-v3';

const FILES = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.webmanifest'
];

const APP_SCOPE = new URL(self.registration.scope).pathname;

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames
            .filter(name =>
              name.startsWith('nathy-ai-') && name !== CACHE
            )
            .map(name => caches.delete(name))
        );
      })
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  if (
    url.origin !== self.location.origin ||
    !url.pathname.startsWith(APP_SCOPE)
  ) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response && response.ok && response.type !== 'opaque') {
          return caches.open(CACHE)
            .then(cache => cache.put(event.request, response.clone()))
            .catch(() => {})
            .then(() => response);
        }

        return response;
      })
      .catch(() => {
        return caches.open(CACHE)
          .then(cache => cache.match(event.request))
          .then(cached => {
            if (cached) return cached;

            if (event.request.mode === 'navigate') {
              const indexUrl = new URL(
                'index.html',
                self.registration.scope
              ).href;

              return caches.open(CACHE)
                .then(cache => cache.match(indexUrl));
            }

            return Response.error();
          });
      })
  );
});
