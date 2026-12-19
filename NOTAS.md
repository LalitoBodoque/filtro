# Filtro rápido

App instalable (PWA) que solo muestra el dibujo "Filtro rápido - Cuadrilla y Peli" en el cel.

## Decisiones
- Abre en horizontal y pantalla completa aunque el cel tenga bloqueada la rotación (`manifest.json`: `orientation: landscape`, `display: fullscreen`).
- Plan B: si el cel no hace caso al manifest, el primer toque pide pantalla completa y horizontal por código.
- El dibujo NO se sube al repo (el repo es público). Se escoge una vez desde el cel y se guarda en el teléfono (IndexedDB).
- Doble toque: cambiar el dibujo. Pellizcar: acercar.
- Funciona sin internet (`sw.js`).

## Cambios
- Subir `VERSION` en `sw.js` con cualquier cambio.
- Cambios a `manifest.json` (orientación, nombre, ícono) solo entran al desinstalar y volver a instalar la app.
