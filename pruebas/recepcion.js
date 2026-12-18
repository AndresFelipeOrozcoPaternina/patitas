const { assert } = require("./ayudas");
const Recepcion = require("../src/dominio/Recepcion");
const { simular } = require("../src/simulacion");
const r = new Recepcion();
assert.equal(r.llamarSiguiente(), null);
r.registrarLlegada({ tipo: "General", mascota: "A" });
r.registrarLlegada({ tipo: "Urgencia", mascota: "B" });
assert.equal(r.llamarSiguiente().mascota, "B");
assert.equal(r.llamarSiguiente().mascota, "A");
const s = simular();
assert.deepEqual(
  s.atendidos.map((t) => t.mascota),
  ["Toby", "Luna", "Kira", "Rocky", "Max", "Simón", "Nala"],
);
assert.deepEqual(
  s.atendidos.map((t) => t.inicio),
  [480, 500, 520, 540, 560, 580, 600],
);
assert.deepEqual(
  s.atendidos.map((t) => t.espera),
  [0, 10, 15, 0, 75, 80, 80],
);
assert.equal(s.promedios.Urgencia, 25 / 3);
assert.equal(s.promedios.General, 58.75);
for (const t of s.atendidos) assert.ok(t.inicio >= t.horaLlegada);
assert.deepEqual(simular([]).atendidos, []);
assert.equal(
  simular([{ tipo: "General", mascota: "tardía", horaLlegada: 900 }])
    .atendidos[0].inicio,
  900,
);
console.log("OK: prioridad, horas, esperas y sala vacía");
