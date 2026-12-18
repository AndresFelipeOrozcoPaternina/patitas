const Lista = require("../src/estructuras/ListaEnlazada");
const { assert, verificar } = require("./ayudas");
const l = new Lista();
assert.equal(
  l.eliminar(() => true),
  null,
);
verificar(l, []);
l.agregarAlFinal("A");
assert.equal(
  l.eliminar(() => true),
  "A",
);
verificar(l, []);
for (const d of ["A", "B", "C"]) l.agregarAlFinal(d);
assert.equal(
  l.buscar((d) => d === "B"),
  "B",
);
assert.equal(
  l.buscar(() => false),
  null,
);
assert.equal(
  l.eliminar((d) => d === "A"),
  "A",
);
verificar(l, ["B", "C"]);
assert.equal(
  l.eliminar((d) => d === "C"),
  "C",
);
verificar(l, ["B"]);
assert.equal(
  l.eliminar(() => false),
  null,
);
verificar(l, ["B"]);
assert.equal(
  l.insertarDespuesDe((d) => d === "B", "D"),
  true,
);
verificar(l, ["B", "D"]);
assert.equal(
  l.insertarDespuesDe((d) => d === "B", "C"),
  true,
);
verificar(l, ["B", "C", "D"]);
assert.equal(
  l.eliminar((d) => d === "C"),
  "C",
);
verificar(l, ["B", "D"]);
assert.equal(
  l.insertarDespuesDe(() => false, "X"),
  false,
);
verificar(l, ["B", "D"]);
console.log("OK: búsqueda, inserción y casos borde de eliminación");
