// Service worker de Filtro rápido: guarda la app y el dibujo para que abran sin internet.
// Subir VERSION en 1 con cualquier cambio a los archivos de la app.
// El dibujo (dibujo.png) NO necesita subir versión: se muestra el guardado al instante
// y, si hay señal, se baja el nuevo por detrás; si cambió, la app lo cambia en pantalla sola.
const VERSION = 'filtro-v11';
const DIBUJO = 'filtro-dibujo';
const ARCHIVOS = [
  './',
  './index.html',
  './manifest.json',
  './icono-192.png',
  './icono-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(Promise.all([
    caches.open(VERSION).then((c) => c.addAll(ARCHIVOS)),
    caches.open(DIBUJO).then((c) => c.add(new Request('./dibujo.png', { cache: 'no-cache' })))
  ]));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  // Borra las versiones viejas de la app (el dibujo se queda)
  e.waitUntil(
    caches.keys().then((llaves) =>
      Promise.all(llaves.filter((k) => k !== VERSION && k !== DIBUJO).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Huella de una respuesta para saber si el dibujo cambió
function huella(r) {
  const h = r.headers;
  return (h.get('etag') || '') + '|' + (h.get('last-modified') || '') + '|' + (h.get('content-length') || '');
}

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);

  // El dibujo: lo guardado primero, y se actualiza por detrás si hay señal
  if (url.pathname.endsWith('/dibujo.png')) {
    e.respondWith(caches.open(DIBUJO).then(async (c) => {
      const guardado = await c.match('./dibujo.png');
      const nuevo = fetch(new Request('./dibujo.png', { cache: 'no-cache' }))
        .then(async (r) => {
          if (!r.ok) return r;
          await c.put('./dibujo.png', r.clone());
          // Si es distinto al guardado, avisa a la app para que lo cambie en pantalla
          if (guardado && huella(guardado) !== huella(r)) {
            const ventanas = await self.clients.matchAll();
            ventanas.forEach((v) => v.postMessage('dibujo-nuevo'));
          }
          return r;
        })
        .catch(() => null);
      if (guardado) { e.waitUntil(nuevo); return guardado; }
      return (await nuevo) || Response.error();
    }));
    return;
  }

  // Lo demás: primero lo guardado; si no está, internet
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request))
  );
});
