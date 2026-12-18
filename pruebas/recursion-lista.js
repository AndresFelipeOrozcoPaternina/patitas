const { assert } = require("./ayudas");
const Lista = require("../src/estructuras/ListaEnlazada");
const { crearRegistro } = require("../src/datos");
for (const [nombre, lista] of crearRegistro().historiales) {
  let total = 0;
  lista.recorrer((d) => (total += d.costo));
  assert.equal(lista.tamanioRecursivo(), lista.obtenerTamanio());
  assert.equal(lista.costoTotalRecursivo(), total);
  const condicion = (d) => d.costo >= 85000;
  assert.equal(lista.buscarRecursivo(condicion), lista.buscar(condicion));
  assert.equal(
    lista.buscarRecursivo(() => false),
    null,
  );
  const salida = [];
  lista.imprimirAlReves((d) => salida.push(d));
  assert.deepEqual(salida, lista.aArreglo().reverse());
  console.log("OK: recursión e iteración coinciden para " + nombre);
}
const vacia = new Lista();
assert.equal(vacia.tamanioRecursivo(), 0);
assert.equal(vacia.costoTotalRecursivo(), 0);
assert.equal(
  vacia.buscarRecursivo(() => true),
  null,
);
vacia.imprimirAlReves(() => {
  throw Error("No debe imprimir");
});
