const Cola = require("../src/estructuras/Cola");
const n = 100000;
const turnos = Array.from({ length: n }, (_, i) => ({
  mascota: "Mascota " + i,
  tutor: "Tutor",
  horaLlegada: i,
  motivo: "Control",
}));
const cola = new Cola();
const arreglo = [];
console.log("Node", process.version, "100.000 turnos");
console.time("Cola encolar");
for (const turno of turnos) cola.encolar(turno);
console.timeEnd("Cola encolar");
console.time("Cola desencolar");
while (!cola.estaVacia()) cola.desencolar();
console.timeEnd("Cola desencolar");
console.time("Array push");
for (const turno of turnos) arreglo.push(turno);
console.timeEnd("Array push");
console.time("Array shift");
while (arreglo.length) arreglo.shift();
console.timeEnd("Array shift");
