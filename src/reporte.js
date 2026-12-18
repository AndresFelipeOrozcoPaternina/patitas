const {crearRegistro} = require('./datos');
function mostrarReporte(registro) {
  for (const [mascota,historial] of registro.historiales) {
    console.log('Historial de ' + mascota); let total = 0;
    historial.recorrer(dato => { console.log(dato); total += dato.costo; });
    console.log(historial.obtenerTamanio() + ' atenciones. Total: $' + total.toLocaleString('es-CO'));
    console.log('Última vacunación:',registro.ultimaVacunacion(mascota) || 'sin registro');
  }
}
if (require.main === module) mostrarReporte(crearRegistro());
module.exports = {mostrarReporte};
