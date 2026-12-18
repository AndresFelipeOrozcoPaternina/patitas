# Bitácora de Patitas

## MiniReto 1: nodos

Lola, gata de 4 años. Diagrama del enlace manual:

```text
cabeza -> [02/02: 85.000] -> [15/03: 40.000] -> [20/05: 150.000] -> null
```

Dos recorridos while independientes imprimen las atenciones y suman $275.000, sin arreglos ni índices. Cada recorrido cuesta O(n) tiempo y O(1) memoria auxiliar.
Al hacer cabeza.siguiente = null, el recorrido termina tras la primera atención. Los otros nodos siguen existiendo si alguien conserva referencias, pero dejan de ser alcanzables desde cabeza. No se pueden recuperar avanzando por esa cadena.

## MiniReto 2: diseño previo de inserciones

| Caso | Agregar al inicio | Agregar al final |
| --- | --- | --- |
| Vacía | cabeza = cola = nuevo -> null | cabeza = cola = nuevo -> null |
| Un nodo A | cabeza -> nuevo -> A <- cola | cabeza -> A -> nuevo <- cola |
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

