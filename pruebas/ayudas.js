const assert = require("node:assert/strict");
function verificar(lista, esperados) {
  assert.deepEqual(lista.aArreglo(), esperados);
  assert.equal(lista.obtenerTamanio(), esperados.length);
  assert.equal(lista.estaVacia(), esperados.length === 0);
  if (!esperados.length) {
    assert.equal(lista.cabeza, null);
    assert.equal(lista.cola, null);
  } else {
    assert.equal(lista.cabeza.dato, esperados[0]);
    assert.equal(lista.cola.dato, esperados[esperados.length - 1]);
    assert.equal(lista.cola.siguiente, null);
    if (esperados.length === 1) assert.equal(lista.cabeza, lista.cola);
  }
}
module.exports = { assert, verificar };
