const assert = require("node:assert/strict");
const Nodo = require("../src/estructuras/Nodo");
const primero = new Nodo({
  fecha: "02/02",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000,
});
const segundo = new Nodo({
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000,
});
const tercero = new Nodo({
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
});
primero.siguiente = segundo;
segundo.siguiente = tercero;
const cabeza = primero;
let actual = cabeza;
while (actual !== null) {
  console.log(actual.dato);
  actual = actual.siguiente;
}
let total = 0;
actual = cabeza;
while (actual !== null) {
  total += actual.dato.costo;
  actual = actual.siguiente;
}
assert.equal(total, 275000);
console.log("Total: $" + total.toLocaleString("es-CO"));
primero.siguiente = null;
let cantidad = 0;
actual = cabeza;
while (actual !== null) {
  cantidad++;
  actual = actual.siguiente;
}
assert.equal(cantidad, 1);
console.log("OK: enlace perdido, solo queda una atención alcanzable");
