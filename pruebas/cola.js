const { assert } = require("./ayudas");
const Cola = require("../src/estructuras/Cola");
const cola = new Cola();
assert.equal(cola.desencolar(), null);
assert.equal(cola.verFrente(), null);
const turnos = ["Lola", "Toby", "Mía", "Max", "Luna"].map((mascota, i) => ({
  mascota,
  tutor: "Tutor " + i,
  horaLlegada: 480 + i,
  motivo: "Control",
}));
for (const turno of turnos) cola.encolar(turno);
assert.equal(cola.tamanio(), 5);
for (const [i, turno] of turnos.entries()) {
  assert.equal(cola.verFrente(), turno);
  assert.equal(cola.desencolar(), turno);
  assert.equal(cola.tamanio(), 4 - i);
}
assert.equal(cola.frente, null);
assert.equal(cola.final, null);
assert.equal(cola.estaVacia(), true);
assert.equal(cola.desencolar(), null);
cola.encolar(turnos[0]);
assert.equal(cola.frente, cola.final);
assert.equal(cola.desencolar(), turnos[0]);
console.log("OK: cinco turnos FIFO y cola vacía reutilizable");
