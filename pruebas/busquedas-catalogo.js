const { assert } = require("./ayudas");
const {
  catalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require("../src/dominio/catalogo");
for (const [nombre, precio, ruta] of [
  ["Consulta general", 60000, ["Patitas", "Consultas", "Consulta general"]],
  ["Gata", 280000, ["Patitas", "Cirugías", "Esterilización", "Gata"]],
  ["Peluquería", null, null],
]) {
  assert.equal(buscarServicio(catalogo, nombre)?.precio ?? null, precio);
  assert.deepEqual(rutaDeServicio(catalogo, nombre), ruta);
}
assert.equal(precioPaquete(catalogo.subcategorias[1]), 702000);
assert.deepEqual(
  serviciosEnRango(catalogo, 80000, 150000).map((s) => s.nombre),
  [
    "Consulta a domicilio",
    "Dermatología",
    "Cardiología",
    "Con anestesia",
    "Triple felina",
  ],
);
assert.deepEqual(
  serviciosEnRango(catalogo, 280000, 280000).map((s) => s.nombre),
  ["Gata"],
);
const vacia = { nombre: "Vacía", servicios: [], subcategorias: [] };
assert.equal(precioPaquete(vacia), 0);
assert.equal(buscarServicio(vacia, "Gata"), null);
assert.equal(rutaDeServicio(vacia, "Gata"), null);
assert.deepEqual(serviciosEnRango(vacia, 0, 1), []);
const temprano = {
  nombre: "Prueba",
  servicios: [{ nombre: "Primero", precio: 1 }],
  get subcategorias() {
    throw Error("Se recorrió después de encontrar");
  },
};
assert.equal(buscarServicio(temprano, "Primero").precio, 1);
assert.deepEqual(rutaDeServicio(temprano, "Primero"), ["Prueba", "Primero"]);
console.log(
  "OK: retorno temprano, rutas, paquete único, rango inclusivo y ausentes",
);
