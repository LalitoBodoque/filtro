# Filtro rápido

App instalable (PWA) que solo muestra el dibujo "Filtro rápido - Cuadrilla y Peli" en el cel.

## Decisiones
- v3: abre en vertical (`orientation: portrait`, igual que Descansos) y en pantalla completa. El dibujo horizontal se acuesta 90° por CSS para llenar la pantalla; Lalo voltea el cel para leerlo. Así no hay que girar la pantalla.
- v1 (horizontal desde el manifest) y v2 (horizontal por código) se atoraban al abrir en el Redmi Note 15: el registro de adb mostró que HyperOS cancela la apertura (`hasBackToHome return START_ABORTED`) y había que picar varias veces.
- El dibujo NO se sube al repo (el repo es público). Se escoge una vez desde el cel y se guarda en el teléfono (IndexedDB). Si el dibujo ya viene girado (más alto que ancho), se muestra tal cual.
- Doble toque: cambiar el dibujo. Pellizcar: acercar.
- Funciona sin internet (`sw.js`).

## Cambios
- Subir `VERSION` en `sw.js` con cualquier cambio.
- Cambios a `manifest.json` (orientación, nombre, ícono) solo entran al desinstalar y volver a instalar la app.
