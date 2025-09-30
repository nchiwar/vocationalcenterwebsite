const CACHE_NAME = 'vocational-center-v3';
const urlsToCache = [
  '/',
  '/index.html',
  '/programs.html',
  '/enrollment.html',
  '/success-stories.html',
  '/contact.html',
  '/styles.css',
  'https://cdn.jsdelivr.net/npm/react@18.2.0/umd/react.production.min.js',
  'https://cdn.jsdelivr.net/npm/react-dom@18.2.0/umd/react-dom.production.min.js',
  'https://cdn.jsdelivr.net/npm/@babel/standalone@7.22.9/babel.min.js',
  'https://cdn.jsdelivr.net/npm/i18next@23.11.5/dist/umd/i18next.min.js',
  'https://cdn.jsdelivr.net/npm/react-i18next@14.1.2/dist/umd/react-i18next.min.js',
  'https://cdn.jsdelivr.net/npm/@reactspring/web@9.7.3/dist/reactspring-web.umd.min.js',
  'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Nunito:wght@400&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
  'https://via.placeholder.com/300x200?text=Catering',
  'https://via.placeholder.com/300x200?text=Tailoring',
  'https://via.placeholder.com/300x200?text=Computer+Skills',
  'https://via.placeholder.com/300x200?text=Phone+Repair',
  'https://via.placeholder.com/300x200'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
      .catch(() => caches.match('/index.html'))
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (!cacheWhitelist.includes(cacheName)) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});