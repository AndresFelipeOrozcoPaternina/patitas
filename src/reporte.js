const { crearRegistro } = require("./datos");
function mostrarReporte(registro) {
  let totalGeneral = 0;
  let cantidadGeneral = 0;
  for (const [mascota, historial] of registro.historiales) {
    console.log("\nHISTORIAL DE " + mascota.toUpperCase());
    const filas = [];
    let total = 0;
    historial.recorrer((dato) => {
      filas.push({
        Fecha: dato.fecha,
        Motivo: dato.motivo,
        Veterinario: dato.veterinario,
        Costo: "$" + dato.costo.toLocaleString("es-CO"),
      });
      total += dato.costo;
    });
    console.table(filas);
    console.log(
      "Atenciones: " +
        historial.obtenerTamanio() +
        " | Total: $" +
        total.toLocaleString("es-CO"),
    );
    const vacuna = registro.ultimaVacunacion(mascota);
    console.log(
      "Última vacunación: " +
        (vacuna ? vacuna.fecha + " — " + vacuna.motivo : "sin registro"),
    );
    totalGeneral += total;
    cantidadGeneral += historial.obtenerTamanio();
  }
  console.log(
    "\nTOTAL GENERAL: " +
      cantidadGeneral +
      " atenciones | $" +
      totalGeneral.toLocaleString("es-CO"),
  );
}
if (require.main === module) mostrarReporte(crearRegistro());
module.exports = { mostrarReporte };
