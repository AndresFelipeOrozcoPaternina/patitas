const { assert } = require("./ayudas");
const { crearRegistro } = require("../src/datos");
const r = crearRegistro();
for (const [nombre, costo] of [
  ["Lola", 275000],
  ["Toby", 265000],
  ["Mía", 280000],
]) {
  let total = 0;
  r.obtenerHistorial(nombre).recorrer((d) => (total += d.costo));
  assert.equal(total, costo);
}
assert.equal(r.ultimaVacunacion("Mía"), null);
assert.equal(r.obtenerHistorial("nadie"), null);
r.registrarAtencion("Lola", {
  fecha: "01/12",
  motivo: "Vacunación refuerzo",
  costo: 45000,
});
assert.equal(r.ultimaVacunacion("Lola").fecha, "01/12");
console.log("OK: tres historiales y última vacunación");
