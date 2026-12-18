# Patitas motor

Motor de historiales veterinarios en JavaScript CommonJS, sin dependencias. Requiere Node.js 18 o posterior.

Ejecutar: `node pruebas/nodos.js`.

Versión v0.1: Nodo, ListaEnlazada y RegistroClinico (Map de historiales). Reporte: `node src/reporte.js`. Pruebas: `node pruebas/lista.js`, `node pruebas/correcciones.js` y `node pruebas/registro.js`.

Versión v0.2: colas FIFO, recepción con urgencias, pila LIFO y editor. Ejecutar la mañana completa: `node src/simulacion.js`. Pruebas: `node pruebas/cola.js`, `node pruebas/recepcion.js`, `node pruebas/editor.js`, `node pruebas/integracion.js`. Comparación de rendimiento: `node pruebas/comparacion-cola.js`.
