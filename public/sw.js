// ─── MOOD Restaurant — Service Worker ────────────────────────────────────────
// Strategy: Cache-first for static assets, Network-first for pages
// Enables full offline menu browsing after first load

const CACHE_VERSION = 'mood-v1';
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const IMAGE_CACHE  = `${CACHE_VERSION}-images`;

// Assets to pre-cache on install
const PRECACHE_URLS = [
  '/',
  '/manifest.json',
  '/favicon.svg',
];

// ─── Install ──────────────────────────────────────────────────────────────────
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      return cache.addAll(PRECACHE_URLS);
    }).then(() => {
      // Skip waiting so the new SW activates immediately
      return self.skipWaiting();
    })
  );
});

// ─── Activate ─────────────────────────────────────────────────────────────────
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name.startsWith('mood-') && name !== STATIC_CACHE && name !== IMAGE_CACHE)
          .map((name) => caches.delete(name))
      );
    }).then(() => {
      return self.clients.claim();
    })
  );
});

// ─── Fetch ────────────────────────────────────────────────────────────────────
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') return;

  // Skip cross-origin requests (except images from Unsplash for demo)
  const isUnsplash = url.hostname.includes('unsplash.com') || url.hostname.includes('images.unsplash.com');
  const isSameOrigin = url.origin === self.location.origin;

  if (!isSameOrigin && !isUnsplash) return;

  // ── Image strategy: Cache-first with fallback ──────────────────────────────
  if (
    request.destination === 'image' ||
    url.pathname.match(/\.(jpg|jpeg|png|webp|avif|gif|svg)$/) ||
    isUnsplash
  ) {
    event.respondWith(
      caches.open(IMAGE_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;

        try {
          const response = await fetch(request);
          if (response.ok) {
            cache.put(request, response.clone());
          }
          return response;
        } catch {
          // Return a placeholder SVG when offline
          return new Response(
            `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
              <rect width="400" height="300" fill="#1A1A1A"/>
              <text x="200" y="155" text-anchor="middle" fill="#3A3A3A" font-size="14" font-family="sans-serif">Imagen no disponible</text>
            </svg>`,
            { headers: { 'Content-Type': 'image/svg+xml' } }
          );
        }
      })
    );
    return;
  }

  // ── Static assets strategy: Cache-first ───────────────────────────────────
  if (
    url.pathname.match(/\.(css|js|woff2?|ttf)$/) ||
    url.pathname.startsWith('/_astro/')
  ) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;

        const response = await fetch(request);
        if (response.ok) {
          cache.put(request, response.clone());
        }
        return response;
      })
    );
    return;
  }

  // ── HTML pages strategy: Network-first with offline fallback ──────────────
  if (request.destination === 'document' || request.headers.get('accept')?.includes('text/html')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const clone = response.clone();
          caches.open(STATIC_CACHE).then((cache) => cache.put(request, clone));
          return response;
        })
        .catch(() => {
          return caches.match(request).then((cached) => {
            if (cached) return cached;
            // Return cached homepage as fallback
            return caches.match('/') ?? new Response('Offline — Menú MOOD', {
              status: 503,
              headers: { 'Content-Type': 'text/plain' },
            });
          });
        })
    );
    return;
  }
});
