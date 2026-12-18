const assert = require("node:assert/strict");
const Lista = require("../src/estructuras/ListaEnlazada");
const lista = new Lista();
for (let i = 0; i < 100000; i++) lista.agregarAlFinal({ costo: 1 });
console.log("Node", process.version, "| nodos:", lista.obtenerTamanio());
try {
  console.log("Resultado recursivo:", lista.tamanioRecursivo());
  console.log("Este entorno pudo completar las llamadas.");
} catch (error) {
  assert.ok(error instanceof RangeError);
  console.log(error.name + ": " + error.message);
}
let cantidad = 0;
lista.recorrer(() => cantidad++);
assert.equal(cantidad, 100000);
console.log("Recorrido iterativo completado:", cantidad);
