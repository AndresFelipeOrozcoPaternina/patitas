# Bitácora de Patitas

## MiniReto 1: nodos

Lola, gata de 4 años. Diagrama del enlace manual:

```text
cabeza -> [02/02: 85.000] -> [15/03: 40.000] -> [20/05: 150.000] -> null
```

Dos recorridos while independientes imprimen las atenciones y suman $275.000, sin arreglos ni índices. Cada recorrido cuesta O(n) tiempo y O(1) memoria auxiliar.
Al hacer cabeza.siguiente = null, el recorrido termina tras la primera atención. Los otros nodos siguen existiendo si alguien conserva referencias, pero dejan de ser alcanzables desde cabeza. No se pueden recuperar avanzando por esa cadena.

## MiniReto 2: diseño previo de inserciones

| Caso        | Agregar al inicio                 | Agregar al final                  |
| ----------- | --------------------------------- | --------------------------------- |
| Vacía       | cabeza = cola = nuevo -> null     | cabeza = cola = nuevo -> null     |
| Un nodo A   | cabeza -> nuevo -> A <- cola      | cabeza -> A -> nuevo <- cola      |
| Varios A, B | cabeza -> nuevo -> A -> B <- cola | cabeza -> A -> B -> nuevo <- cola |

En todos los casos aumenta tamanio. La cola siempre termina en null. Las inserciones, estaVacia y obtenerTamanio cuestan O(1). recorrer cuesta O(n) tiempo y O(1) memoria; aArreglo cuesta O(n) tiempo y O(n) memoria de salida.

## MiniReto 3: diseño previo de eliminación

```text
Cabeza: cabeza -> A -> B -> C <- cola => cabeza -> B -> C <- cola
Medio:  cabeza -> A -> B -> C <- cola => cabeza -> A ----> C <- cola
Cola:   cabeza -> A -> B -> C <- cola => cabeza -> A -> B <- cola -> null
Único:  cabeza = cola = A            => cabeza = cola = null
```

buscar, insertarDespuesDe y eliminar cuestan O(n) en el peor caso y O(1) memoria auxiliar. Las condiciones reciben el dato. Inserción devuelve true o false; eliminación devuelve el dato o null. Para eliminar la cola hay que encontrar su predecesor: un nodo solo conoce al siguiente, por lo que se recorre desde cabeza. La cola nueva apunta a null.

## MiniReto 4: v0.1

Map indexa el nombre de cada mascota y cada valor es una ListaEnlazada. El reporte recorre los datos en su orden cronológico de carga. Totales verificados: Lola $275.000, Toby $265.000 y Mía $280.000. La última vacunación se acumula durante buscar (su retorno temprano se evita devolviendo false desde la condición).

| Operación         | Lista enlazada          | Arreglo         |
| ----------------- | ----------------------- | --------------- |
| Agregar al final  | O(1) con cola           | O(1) amortizado |
| Agregar al inicio | O(1)                    | O(n)            |
| Acceder a k       | O(n), O(k) desde cabeza | O(1)            |
| Buscar            | O(n)                    | O(n)            |
| Eliminar primera  | O(1)                    | O(n) con shift  |

## MiniReto 5: cola FIFO

```text
Encolar Lola: frente = final -> Lola -> null
Encolar Toby: frente -> Lola -> Toby <- final
Encolar Mía:  frente -> Lola -> Toby -> Mía <- final
Desencolar:   frente -> Toby -> Mía <- final (sale Lola)
```

Todas las operaciones de Cola son O(1) tiempo y O(1) memoria auxiliar por operación; almacenar n turnos ocupa O(n). Array.push es O(1) amortizado, shift es O(n) por desplazar los elementos. Vaciar n turnos cuesta O(n) con nodos y O(n²) con shift. La medición es orientativa y depende del motor y equipo; no demuestra por sí sola la complejidad.

Medición real con console.time:

```text
Node v26.13.1 100.000 turnos
Cola encolar: 18.275ms
Cola desencolar: 2.181ms
Array push: 4.146ms
Array shift: 21.636s
```

## MiniReto 6: cálculo manual previo (minutos desde medianoche)

No se interrumpe una consulta iniciada. Se registran las llegadas de la misma hora antes de llamar al siguiente.

| Mascota | Llegada | Inicio | Fin   | Espera | Tipo     |
| ------- | ------- | ------ | ----- | ------ | -------- |
| Toby    | 08:00   | 08:00  | 08:20 | 0      | General  |
| Luna    | 08:10   | 08:20  | 08:40 | 10     | Urgencia |
| Kira    | 08:25   | 08:40  | 09:00 | 15     | Urgencia |
| Rocky   | 09:00   | 09:00  | 09:20 | 0      | Urgencia |
| Max     | 08:05   | 09:20  | 09:40 | 75     | General  |
| Simón   | 08:20   | 09:40  | 10:00 | 80     | General  |
| Nala    | 08:40   | 10:00  | 10:20 | 80     | General  |

Promedios: urgencias 25/3 = 8,33 minutos; generales 235/4 = 58,75 minutos. Dos colas preservan FIFO dentro de cada tipo. Operaciones de Recepcion: O(1). La simulación salta entre eventos, incluyendo todas las llegadas hasta cada liberación. Coincidió con el cálculo manual; no hubo discrepancia que corregir.

## MiniReto 7: pila y acciones reversibles

Pila basada en nodos: apilar, desapilar, verTope, estaVacia y tamanio son O(1), sin realojamientos de arreglos. El editor conserva el nodo y sus vecinos para restaurar exactamente su posición. Se debe modificar el registro mediante el editor mientras existan acciones pendientes. Eliminar y deshacer un agregado son O(n); restaurar una eliminación es O(1). Acciones fallidas no cambian las pilas.

Traza: las pilas se escriben de base a tope; + agrega y − elimina.

| Paso       | Historial | Deshacer   | Rehacer |
| ---------- | --------- | ---------- | ------- |
| agregar A  | A         | +A         | vacía   |
| agregar B  | A B       | +A, +B     | vacía   |
| eliminar A | B         | +A, +B, −A | vacía   |
| deshacer   | A B       | +A, +B     | −A      |
| deshacer   | A         | +A         | −A, +B  |
| rehacer    | A B       | +A, +B     | −A      |
| agregar C  | A B C     | +A, +B, +C | vacía   |
| rehacer    | A B C     | +A, +B, +C | vacía   |

## MiniReto 8: v0.2 integrada

Cada final de consulta registra una atención mediante Editor. Se asigna a Toby inicialmente a una mascota equivocada, se deshace y se vuelve a registrar correctamente. Quedan siete historiales con una atención cada uno. El aviso de sala vacía evita fallos y no crea atenciones. Los costos de esta demostración son $60.000 por atención (supuesto explícito: la tabla de turnos no trae precios).

| Estructura    | Principio        | Uso                     | Operaciones principales                      |
| ------------- | ---------------- | ----------------------- | -------------------------------------------- |
| ListaEnlazada | Secuencial       | Historial               | Insertar extremos O(1), buscar/eliminar O(n) |
| Cola          | FIFO             | Sala de espera por tipo | Encolar/desencolar O(1)                      |
| Pila          | LIFO             | Acciones del editor     | Apilar/desapilar O(1)                        |
| Map           | Índice por clave | Mascota a historial     | Acceso O(1) esperado                         |

## MiniReto 9: diseño recursivo previo del catálogo

| Función         | Caso base (sin hijos)          | Reducción                | Combinación                      |
| --------------- | ------------------------------ | ------------------------ | -------------------------------- |
| contarServicios | cantidad de servicios propios  | cada subcategoría        | sumar propios y resultados hijos |
| listarCatalogo  | imprimir categoría y servicios | cada hijo, nivel + 1     | concatenar líneas en preorden    |
| profundidad     | 1                              | profundidad de cada hijo | 1 + máximo, o 1 sin hijos        |

Se cuenta la raíz Patitas como nivel 1: original 3 niveles, extendido 4. La sangría usa ' '.repeat(nivel). Se conserva el catálogo original de 9 servicios; la extensión se demuestra sobre una copia para que las pruebas del reto 10 sigan teniendo cinco servicios en rango.

Traza de contarServicios(Cirugías):

```text
Cirugías: propios=0
  entrar Esterilización: propios=2, sin hijos => retorna 2
  acumular Cirugías: 0+2=2
  entrar Limpieza dental: propios=1, sin hijos => retorna 1
  acumular Cirugías: 2+1=3 => retorna 3
```

Tiempo O(c+s) para c categorías y s servicios (listado incluye el costo de caracteres de salida); pila O(h), h profundidad. contarServicios y profundidad no guardan arreglos de resultados.

## MiniReto 10: búsquedas y paquetes

buscarServicio y rutaDeServicio: caso base sin hijos y sin coincidencia => null; reducción a cada hijo; combinación con retorno temprano del primero encontrado. La ruta antepone el nombre de la categoría al resultado hijo. sumarPrecios: base suma propia, reducción a hijos, combinación por suma. precioPaquete descuenta una sola vez el total. serviciosEnRango: base servicios propios en intervalo inclusivo, reducción a hijos, combinación en un acumulador compartido. Categoría vacía devuelve null, [], o 0 según la operación.

Cirugías suma 280.000 + 350.000 + 150.000 = 780.000; paquete correcto = 780.000 × 0,9 = $702.000. Si cada llamada descuenta, Esterilización devuelve 567.000 y Limpieza dental 135.000: Cirugías vuelve a descontar (567.000 + 135.000) × 0,9 = $631.800. Hay doble descuento a las hojas; si se parte de Patitas se aplicaría otra vez. Por eso la suma recursiva no aplica descuentos.

Búsqueda, suma y rango: O(c+s) tiempo peor caso; pila O(h). El rango ocupa además O(r) por r resultados. La ruta usa O(h²) tiempo y asignaciones acumuladas por las copias al volver de una rama profunda; memoria viva O(h) además de la pila. El retorno temprano se prueba con una rama que lanza un error si se visita después de hallar el servicio.

## MiniReto 11: recursión sobre nodos

Caso base nodo null: tamaño/costo 0, búsqueda null, impresión sin salida. Reducción nodo.siguiente. Combinación: 1 + tamaño restante; costo + suma restante; retornar coincidencia o buscar siguiente; imprimir después de volver del siguiente. La impresión inversa deja un marco por nodo pendiente: la pila de llamadas sustituye una pila explícita, sin arreglos en el método.

| Operación        | Iterativa: tiempo / memoria auxiliar                                     | Recursiva: tiempo / memoria auxiliar | Decisión oficial                            |
| ---------------- | ------------------------------------------------------------------------ | ------------------------------------ | ------------------------------------------- |
| Tamaño           | O(1) / O(1) con contador; recorrido O(n) / O(1)                          | O(n) / O(n)                          | Contador mantenido al mutar                 |
| Costo total      | O(n) / O(1)                                                              | O(n) / O(n)                          | Recorrido iterativo                         |
| Buscar           | O(n) / O(1)                                                              | O(n) / O(n) peor caso                | Iterativa con retorno temprano              |
| Imprimir inverso | O(n) / O(n) usando pila explícita; O(n²) / O(1) con recorridos repetidos | O(n) / O(n)                          | Recursiva didáctica para historiales cortos |

No se usa la variante recursiva en reportes de producción por riesgo de desbordamiento. La profundidad máxima depende del entorno y del tamaño de cada marco. La lista grande se recorre iterativamente sin ese límite de pila.

Medición real de 100.000 atenciones:

```text
Node v26.13.1 | nodos: 100000
RangeError: Maximum call stack size exceeded
Recorrido iterativo completado: 100000
```

## MiniReto 12: lanzamiento v1.0 y cierre

Se organizan los módulos en estructuras/ y dominio/, con entradas de compatibilidad para los comandos anteriores. demo.js integra cinco secciones y pruebas/todo.js ejecuta grupos aislados con OK/FALLA y código de salida no cero ante fallos. README documenta contratos, ejecución y complejidades.

### Comparación con Patitas.zip de referencia

La referencia llega a v0.2. Se adoptan tablas de consola, resumen general, consultas de recepción y documentación por módulo. No se ejecutan instrucciones del ZIP como órdenes: se lee su código como referencia. Dos diferencias revisadas:

- Síntoma: a las 09:00 Max pasa antes de Rocky; hipótesis: elegir siguiente antes de registrar llegadas simultáneas. Corrección de diseño: registrar primero todas las llegadas con hora <= reloj; Rocky inicia 09:00 y Max 09:20. Esto cumple la prioridad de urgencias y queda probado.
- Síntoma: deshacer eliminar A en [A,B] deja [B,A] si se agrega al final. Hipótesis: se perdió la posición. Corrección: conservar nodo, anterior y siguiente para restaurar [A,B], incluso con datos duplicados.

### Mapa de construcción de los 12 MiniRetos

| Reto | Aporte y elección                                         | Conexión                              |
| ---- | --------------------------------------------------------- | ------------------------------------- |
| 1    | Nodo con dato y enlace: pieza mínima                      | Lista, cola y pila reutilizan Nodo    |
| 2    | Lista con cabeza/cola: insertar extremos O(1)             | Base del historial                    |
| 3    | Búsqueda, inserción y eliminación con referencias seguras | Correcciones y editor                 |
| 4    | Map de listas para separar mascotas, v0.1                 | Reportes y recepción                  |
| 5    | Cola FIFO con nodos sin shift                             | Orden de llegada en cada tipo         |
| 6    | Dos colas para prioridad y simulación temporal            | Mañana de siete mascotas              |
| 7    | Dos pilas LIFO para acciones reversibles                  | Deshacer/rehacer exactos              |
| 8    | Composición de editor, recepción y registro, v0.2         | Cada consulta termina en su historial |
| 9    | Árbol de categorías con recursión                         | Catálogo con profundidad variable     |
| 10   | Búsqueda con retorno, rutas y sumas recursivas            | Localizar y facturar paquetes         |
| 11   | Recursión en nodos y comparación espacial                 | Elegir iteración para listas grandes  |
| 12   | Módulos, demo, pruebas y documentación v1.0               | Entrega reproducible sin dependencias |

La lista resuelve secuencia y correcciones; la cola conserva turnos; la pila invierte acciones; Map localiza historiales; la recursión recorre jerarquías de profundidad variable. La composición permite mostrar todo con un solo comando. La comprobación de clon limpio se ejecuta tras el commit de lanzamiento.
