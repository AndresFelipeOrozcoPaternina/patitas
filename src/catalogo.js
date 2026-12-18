const api = require("./dominio/catalogo");
if (require.main === module) {
  api.listarCatalogo(api.catalogo);
  console.log(
    "Servicios:",
    api.contarServicios(api.catalogo),
    "Niveles:",
    api.profundidad(api.catalogo),
  );
  const extendido = api.crearCatalogoExtendido();
  api.listarCatalogo(extendido);
  console.log(
    "Extendido:",
    api.contarServicios(extendido),
    "servicios,",
    api.profundidad(extendido),
    "niveles",
  );
}
module.exports = api;
