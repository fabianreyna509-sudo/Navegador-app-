self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  // No guarda nada en caché para maximizar la velocidad de los 300 Mbps
  e.respondWith(fetch(e.request));
});