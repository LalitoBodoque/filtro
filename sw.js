// Service worker de Filtro rápido: guarda la app para que abra sin internet.
// Subir VERSION en 1 con cualquier cambio a los archivos, si no el cel no se entera.
// El dibujo NO va aquí: vive en el cel (IndexedDB), nunca en el repo.
const VERSION = 'filtro-v3';
const ARCHIVOS = [
  './',
  './index.html',
  './manifest.json',
  './icono-192.png',
  './icono-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  // Borra las versiones viejas
  e.waitUntil(
    caches.keys().then((llaves) =>
      Promise.all(llaves.filter((k) => k !== VERSION).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  // Primero lo guardado; si no está, internet
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request))
  );
});
