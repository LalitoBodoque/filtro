# Filtro rápido

App instalable (PWA) que solo muestra el dibujo "Filtro rápido - Cuadrilla y Peli" en el cel.

## Decisiones
- v4: el dibujo vive en el repo como `dibujo.png`. Lalo decidió (19 dic 2026) que puede ser público. Cuando cambie el dibujo, Claudia sube el nuevo aquí (con visto bueno) y la app lo agarra sola: abre al instante con el guardado y, si hay señal, baja el nuevo por detrás y lo cambia en pantalla en unos segundos (v5).
- `dibujo.png` va con las proporciones exactas de la pantalla del Redmi Note 15 (2392 x 1080), rellenando con blanco a los lados para no estirar ni recortar. Fondo de la página blanco, igual que el dibujo.
- v3: abre en vertical (`orientation: portrait`, igual que Descansos) y en pantalla completa. El dibujo horizontal se acuesta 90° por CSS; Lalo voltea el cel para leerlo.
- v1 (horizontal desde el manifest) y v2 (horizontal por código) se atoraban al abrir en el Redmi Note 15: el registro de adb mostró que HyperOS cancela la apertura (`hasBackToHome return START_ABORTED`) y había que picar varias veces. No regresar a forzar horizontal.
- `dibujo.png` lleva la fecha de su versión arriba a la derecha, en gris ("Versión del 19 dic 2026"). Debe coincidir con la fecha del punto 5 de la guía del proyecto Ensayo General. Cada dibujo nuevo lleva su fecha.
- v7: a pedido de Lalo, el dibujo usa toda la ventana, incluida la franja del hueco de la cámara (no le molesta el hueco). Chrome decide al abrir si presta esa franja; a veces la presta un momento después, por eso se vuelve a medir con cada `resize` y a los 0.3, 0.8, 1.5 y 3 s. El tamaño se mide con JS sobre la caja real (`acomodar`), no con vh. (v6 dejaba la franja libre siempre; se quitó.)
- v8: un toque sobre el dibujo pide pantalla completa con la API de Fullscreen (si no está ya), porque al abrir Chrome a veces no presta la franja de la cámara (error conocido de Chrome al arrancar en pantalla completa con viewport-fit=cover). Con Atrás se sale de esa pantalla completa primero. Si no funciona en el Redmi, Lalo decidió dejar la franja así y no moverle más.
- v9 tenía doble toque para cerrar con `window.close()`: en el Redmi no funcionó (Chrome no deja que la app se cierre sola). Se quitó en v10. Para salir: Atrás o el botón de inicio.
- v10: al regresar a la app desde segundo plano también revisa si hay dibujo nuevo (`visibilitychange`).
- v11: en la PC (ventana horizontal) el dibujo ya no se acuesta: se ve derecho y a todo lo ancho. Solo se acuesta cuando la ventana es vertical (el cel), así que en el cel abre igual que antes. En la PC, un clic pide pantalla completa; Esc para salir.
- v12: v11 no salía en la PC sin Ctrl + Shift + R porque el service worker guardaba el index.html viejo (lo tomaba del caché del navegador al instalarse) y lo servía siempre. Ahora la página se pide primero a internet (si tarda más de 3 s o no hay señal, sale la guardada), la instalación guarda con `cache: 'reload'` y, si entra una versión nueva con la app abierta, recarga sola una vez.
- El letrero gris "Para salir de la pantalla completa..." lo pone Chrome cada vez que se pide pantalla completa con un toque (v8); la app no lo puede quitar. Se va solo en unos segundos.
- Ya no hay "Escoger dibujo". Pellizcar: acercar.
- Funciona sin internet (`sw.js`).

## Cambios
- Subir `VERSION` en `sw.js` con cualquier cambio a la app. Para cambiar solo el dibujo no hace falta: basta reemplazar `dibujo.png` (proporción 2392 x 1080, blanco a los lados si hace falta).
- Cambios a `manifest.json` (orientación, nombre, ícono) solo entran al desinstalar y volver a instalar la app.
