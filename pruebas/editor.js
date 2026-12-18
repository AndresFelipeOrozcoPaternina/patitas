const { assert, verificar } = require("./ayudas");
const Pila = require("../src/estructuras/Pila");
const Editor = require("../src/dominio/Editor");
const p = new Pila();
assert.equal(p.desapilar(), null);
assert.equal(p.verTope(), null);
p.apilar("A");
p.apilar("B");
assert.equal(p.verTope(), "B");
assert.equal(p.tamanio(), 2);
assert.equal(p.desapilar(), "B");
assert.equal(p.desapilar(), "A");
assert.ok(p.estaVacia());
const e = new Editor();
const A = { costo: 1 },
  B = { costo: 2 },
  C = { costo: 3 };
assert.equal(e.deshacer(), null);
assert.equal(e.rehacer(), null);
const comprobar = (datos, d, r) => {
  verificar(e.registro.obtenerHistorial("Lola"), datos);
  assert.equal(e.pilaDeshacer.tamanio(), d);
  assert.equal(e.pilaRehacer.tamanio(), r);
};
e.agregar("Lola", A);
comprobar([A], 1, 0);
e.agregar("Lola", B);
comprobar([A, B], 2, 0);
e.eliminar("Lola", (d) => d === A);
comprobar([B], 3, 0);
e.deshacer();
comprobar([A, B], 2, 1);
e.deshacer();
comprobar([A], 1, 2);
e.rehacer();
comprobar([A, B], 2, 1);
e.agregar("Lola", C);
comprobar([A, B, C], 3, 0);
assert.equal(e.rehacer(), null);
comprobar([A, B, C], 3, 0);
assert.equal(
  e.eliminar("nadie", () => true),
  null,
);
assert.equal(
  e.eliminar("Lola", () => false),
  null,
);
const duplicados = new Editor();
duplicados.agregar("Toby", A);
duplicados.agregar("Toby", A);
duplicados.deshacer();
verificar(duplicados.registro.obtenerHistorial("Toby"), [A]);
duplicados.deshacer();
assert.equal(duplicados.registro.obtenerHistorial("Toby"), null);
duplicados.rehacer();
verificar(duplicados.registro.obtenerHistorial("Toby"), [A]);
const extremos = new Editor();
extremos.agregar("Mía", A);
extremos.agregar("Mía", B);
extremos.agregar("Mía", C);
for (const dato of [B, C, A]) {
  extremos.eliminar("Mía", (d) => d === dato);
  extremos.deshacer();
  verificar(extremos.registro.obtenerHistorial("Mía"), [A, B, C]);
  extremos.rehacer();
  extremos.deshacer();
}
console.log(
  "OK: pila LIFO, ocho pasos del editor, duplicados y restauración de posiciones",
);
