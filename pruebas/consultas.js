const { assert } = require("./ayudas");
const Recepcion = require("../src/dominio/Recepcion");
const r = new Recepcion();
assert.equal(r.obtenerProximo(), null);
assert.equal(r.hayEsperando(), false);
const general = { tipo: "General", mascota: "A" },
  urgente = { tipo: "Urgencia", mascota: "B" };
r.registrarLlegada(general);
r.registrarLlegada(urgente);
assert.equal(r.obtenerProximo(), urgente);
assert.equal(r.obtenerProximo(), urgente);
assert.deepEqual(r.estadisticas(), {
  urgenciasEsperando: 1,
  generalesEsperando: 1,
  totalEsperando: 2,
});
assert.equal(r.llamarSiguiente(), urgente);
assert.equal(r.obtenerProximo(), general);
assert.throws(() => r.registrarLlegada({ tipo: "desconocido" }), TypeError);
assert.equal(r.generales.obtenerTamanio(), 1);
console.log("OK: consultas sin retirar turnos y validación del tipo");
