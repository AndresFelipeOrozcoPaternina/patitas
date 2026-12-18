const { assert } = require("./ayudas");
const { simularIntegrada, llamarConAviso } = require("../src/simulacion");
const s = simularIntegrada();
assert.equal(s.registro.historiales.size, 7);
assert.equal(s.registro.obtenerHistorial("Mascota equivocada"), null);
for (const t of s.atendidos) {
  const h = s.registro.obtenerHistorial(t.mascota);
  assert.equal(h.obtenerTamanio(), 1);
  assert.equal(h.cabeza.dato.motivo, t.motivo);
  assert.equal(h.cabeza.dato.fin, t.fin);
}
let mensaje = "";
assert.equal(
  llamarConAviso(s.recepcion, (m) => (mensaje = m)),
  null,
);
assert.match(mensaje, /vacía/);
assert.equal(s.editor.rehacer(), null);
console.log(
  "OK: siete atenciones correctas, error deshecho y aviso de sala vacía",
);
