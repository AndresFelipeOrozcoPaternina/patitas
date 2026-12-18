# Bitácora de Patitas

## MiniReto 1: nodos

Lola, gata de 4 años. Diagrama del enlace manual:

```text
cabeza -> [02/02: 85.000] -> [15/03: 40.000] -> [20/05: 150.000] -> null
```

Dos recorridos while independientes imprimen las atenciones y suman $275.000, sin arreglos ni índices. Cada recorrido cuesta O(n) tiempo y O(1) memoria auxiliar.
Al hacer cabeza.siguiente = null, el recorrido termina tras la primera atención. Los otros nodos siguen existiendo si alguien conserva referencias, pero dejan de ser alcanzables desde cabeza. No se pueden recuperar avanzando por esa cadena.
