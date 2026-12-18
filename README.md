# Patitas — Motor clínico veterinario v1.0

Proyecto educativo en JavaScript CommonJS que aplica listas enlazadas a historiales clínicos, colas a la recepción, pilas a deshacer/rehacer y recursión a un catálogo de servicios. Ejecuta una mañana de siete consultas, respeta las urgencias y corrige un registro en la mascota equivocada.

## Ejecutar desde cero

Requiere **Node.js 18 o posterior** y Git para clonar. No tiene dependencias: no hace falta instalar paquetes.

```bash
git clone https://github.com/AndresFelipeOrozcoPaternina/patitas.git
cd patitas
node demo.js
node pruebas/todo.js
```

Desde el ZIP, extraer y abrir una terminal en la carpeta que contiene demo.js. Los mismos comandos funcionan allí. También se puede usar npm start y npm test.

## Demostración

`node demo.js` muestra cinco secciones numeradas:

1. Catálogo de 9 servicios con su jerarquía y precios.
2. Recepción del sábado con prioridad, horas, esperas y aviso de sala vacía.
3. Corrección de mascota equivocada con deshacer y demostración de rehacer.
4. Siete historiales finales en tablas con cantidades y totales.
5. Búsqueda de Gata, ruta completa y paquete Cirugías por $702.000.

El reporte estático de Lola, Toby y Mía se ejecuta aparte y conserva los datos originales de la actividad.

## Organización

```text
demo.js                       Demostración de cinco secciones
src/
  estructuras/                Nodo, ListaEnlazada, Cola, Pila
  dominio/                    RegistroClinico, Recepcion, Editor, catalogo
  datos.js                    Historiales digitalizados de Lola, Toby y Mía
  reporte.js                  Tablas de historiales y resumen general
  simulacion.js               Motor de eventos y simulación integrada
  *.js                        Entradas compatibles de los primeros retos
pruebas/
  todo.js                     Ejecutor con resultados OK/FALLA y código de salida
  *.js                        Pruebas por estructura, dominio y casos borde
bitacora.md                   Diseño, diagramas, trazas y mediciones reales
```

Los archivos de clases en src/ delegan a los módulos de estructuras/ y dominio/ para mantener los comandos de los primeros retos. No duplican implementaciones.

## Comandos

| Comando                          | Resultado                                                  |
| -------------------------------- | ---------------------------------------------------------- |
| node demo.js                     | Demostración completa v1.0                                 |
| node pruebas/todo.js             | 12 grupos de pruebas normales y de borde                   |
| node src/reporte.js              | Lola $275.000, Toby $265.000, Mía $280.000                 |
| node src/simulacion.js           | Mañana integrada y corrección de un error                  |
| node src/catalogo.js             | Catálogo original y extendido: 9/10 servicios, 3/4 niveles |
| node pruebas/comparacion-cola.js | Medición de 100.000 turnos, nodos frente a push/shift      |
| node pruebas/desbordamiento.js   | Experimento de pila de llamadas y comparación iterativa    |

Las mediciones se ejecutan por separado: no forman parte de la suite rápida y pueden tardar. El desbordamiento esperado se captura como RangeError, sin abortar el experimento.

## Estructuras, operaciones y complejidad

n es el número de nodos del historial o estructura; c y s son categorías y servicios; h es la profundidad; r es la cantidad de resultados. Se asume que las condiciones y callbacks son O(1).

| Estructura / módulo | Uso y operaciones                                                                             | Tiempo peor caso                   | Memoria auxiliar          |
| ------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------- | ------------------------- |
| Nodo                | Crear dato y enlace                                                                           | O(1)                               | O(1)                      |
| ListaEnlazada       | agregarAlInicio / agregarAlFinal                                                              | O(1)                               | O(1) por inserción        |
| ListaEnlazada       | estaVacia / obtenerTamanio                                                                    | O(1)                               | O(1)                      |
| ListaEnlazada       | buscar / insertarDespuesDe / eliminar / recorrer                                              | O(n)                               | O(1)                      |
| ListaEnlazada       | aArreglo                                                                                      | O(n)                               | O(n) de salida            |
| ListaEnlazada       | tamanioRecursivo / costoTotalRecursivo / buscarRecursivo / imprimirAlReves                    | O(n)                               | O(n) de pila              |
| Cola FIFO           | encolar / desencolar / verFrente / estaVacia / tamanio / obtenerTamanio                       | O(1)                               | O(1) por operación        |
| Pila LIFO           | apilar / desapilar / verTope / estaVacia / tamanio / obtenerTamanio                           | O(1)                               | O(1) por operación        |
| Map                 | Índice mascota → historial, acceso e inserción                                                | O(1) esperado, depende del motor   | O(m) para m mascotas      |
| RegistroClinico     | registrarAtencion / obtenerHistorial                                                          | O(1) esperado                      | O(1) por registro         |
| RegistroClinico     | ultimaVacunacion                                                                              | O(n)                               | O(1)                      |
| RegistroClinico     | obtenerMascotas / obtenerTodasLasMascotas                                                     | O(m) / O(m + N)                    | O(m) / O(m + N) de salida |
| Recepcion           | registrarLlegada / llamarSiguiente / obtenerProximo / estadisticas / hayEsperando / estaVacia | O(1)                               | O(1)                      |
| Editor              | agregar; deshacer agregado; rehacer agregado                                                  | O(1) esperado; O(n); O(1) esperado | O(1) por acción           |
| Editor              | eliminar; deshacer eliminación; rehacer eliminación                                           | O(n); O(1); O(n)                   | O(1) por acción           |
| Catálogo            | contarServicios / listarCatalogo / profundidad / buscarServicio / precioPaquete               | O(c+s), más caracteres impresos    | O(h) de pila              |
| Catálogo            | rutaDeServicio                                                                                | O(c+s+h²) por copias de ruta       | O(h) viva                 |
| Catálogo            | serviciosEnRango                                                                              | O(c+s)                             | O(h+r)                    |

N es el total de atenciones en todos los historiales. Cada lista, cola o pila almacena O(n) nodos. Las pilas del editor conservan las acciones y referencias necesarias para revertirlas; una acción nueva descarta la rama de rehacer en O(1) asignando una pila nueva (el recolector recupera la memoria después).

## Contratos y decisiones

- Atenciones: {fecha, motivo, veterinario, costo}. Los costos son números en pesos colombianos.
- Turnos: {mascota, tutor, horaLlegada, tipo, motivo}. Las horas internas son minutos desde medianoche; tipo es General o Urgencia.
- Colas y pilas vacías devuelven null al retirar o consultar. Lista.buscar/eliminar y Editor.eliminar devuelven null cuando no encuentran; insertarDespuesDe devuelve false. Editor.deshacer/rehacer devuelven la acción o null.
- El editor restaura el nodo en su posición original y distingue nodos aunque compartan el mismo objeto dato. Durante una sesión de edición hay que modificar el registro mediante Editor para mantener válidas sus acciones.
- Los historiales conservan el orden de inserción: quien carga datos debe hacerlo cronológicamente. No se ordenan fechas automáticamente.
- Última vacunación recorre con buscar y conserva la última coincidencia en el historial cronológico. No usa índices para encontrarla.
- El catálogo cuenta la raíz como nivel 1; la extensión Oftalmología se hace sobre una copia. Las búsquedas se detienen en la primera coincidencia. El rango es inclusivo y el descuento de paquete se aplica una vez.
- La simulación no interrumpe consultas iniciadas. Procesa las llegadas de una hora antes de elegir al siguiente de esa misma hora. El orden es Toby, Luna, Kira, Rocky, Max, Simón, Nala; promedios 8,33 y 58,75 minutos para urgencias y generales.
- La tabla original de turnos no trae fecha ni precios: la demostración usa fecha 06/06 y $60.000 por consulta, separados de las horas inicio/fin.
- Los reportes oficiales usan recorridos iterativos. Los métodos recursivos de listas son didácticos y pueden desbordar la pila con historiales grandes.

## Referencia y entrega

Se tomó D:\Patitas.zip (v0.2, retos 1–8) como referencia de presentación, documentación y consultas de recepción. Se completan los 12 retos originales hasta v1.0. Se conserva la regla de prioridad cuando una urgencia llega justo al liberarse el consultorio y se restaura la posición exacta al deshacer una eliminación; estas dos decisiones difieren de la referencia.

El repositorio existente se llama patitas; el paquete se llama patitas-motor. El historial conserva un commit por MiniReto. Ver [bitácora](bitacora.md) para los 12 diseños y el mapa de construcción.

El ZIP de entrega incluye historial.git.bundle y COMMITS.txt. Para recuperar el repositorio con sus commits: git clone historial.git.bundle patitas-motor. El código también se ejecuta directamente desde la carpeta extraída.

