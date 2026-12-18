const {
  catalogo,
  listarCatalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
} = require("./src/dominio/catalogo");
const {
  simularIntegrada,
  mostrarSimulacion,
  llamarConAviso,
} = require("./src/simulacion");
const { mostrarReporte } = require("./src/reporte");
function seccion(numero, titulo) {
  console.log(
    "\n" +
      "=".repeat(72) +
      "\n" +
      numero +
      ". " +
      titulo +
      "\n" +
      "=".repeat(72),
  );
}
seccion(1, "CATÁLOGO DE SERVICIOS");
listarCatalogo(catalogo);
seccion(2, "SIMULACIÓN DE LA MAÑANA CON URGENCIAS");
const resultado = simularIntegrada();
mostrarSimulacion(resultado);
llamarConAviso(resultado.recepcion);
seccion(3, "CORRECCIÓN CON DESHACER Y REHACER");
for (const mensaje of resultado.correcciones) console.log(mensaje);
const editor = resultado.editor;
const ultima = editor.pilaDeshacer.verTope();
const antes = editor.registro.obtenerHistorial(ultima.mascota).obtenerTamanio();
editor.deshacer();
console.log(
  "Deshacer última atención de " +
    ultima.mascota +
    ": " +
    antes +
    " -> " +
    (editor.registro.obtenerHistorial(ultima.mascota)?.obtenerTamanio() ?? 0),
);
editor.rehacer();
console.log(
  "Rehacer: historial restaurado con " +
    editor.registro.obtenerHistorial(ultima.mascota).obtenerTamanio() +
    " atención.",
);
seccion(4, "HISTORIALES FINALES");
mostrarReporte(resultado.registro);
seccion(5, "BÚSQUEDA, RUTA Y PRECIO DE PAQUETE");
const servicio = buscarServicio(catalogo, "Gata");
console.log(
  "Servicio: " +
    servicio.nombre +
    " | $" +
    servicio.precio.toLocaleString("es-CO"),
);
console.log("Ruta: " + rutaDeServicio(catalogo, "Gata").join(" › "));
console.log(
  "Paquete Cirugías (10 % de descuento): $" +
    precioPaquete(catalogo.subcategorias[1]).toLocaleString("es-CO"),
);
