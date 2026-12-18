const { assert } = require("./ayudas");
const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  crearCatalogoExtendido,
} = require("../src/dominio/catalogo");
assert.equal(contarServicios(catalogo), 9);
assert.equal(profundidad(catalogo), 3);
const extendido = crearCatalogoExtendido();
assert.equal(contarServicios(extendido), 10);
assert.equal(profundidad(extendido), 4);
const lineas = [];
listarCatalogo(extendido, 0, (linea) => lineas.push(linea));
assert.ok(lineas.includes("      Oftalmología"));
assert.ok(lineas.includes("        Examen ocular: $100.000"));
assert.equal(
  contarServicios({ nombre: "Vacía", servicios: [], subcategorias: [] }),
  0,
);
assert.equal(
  profundidad({ nombre: "Vacía", servicios: [], subcategorias: [] }),
  1,
);
console.log("OK: catálogo original, extensión automática y categoría vacía");
