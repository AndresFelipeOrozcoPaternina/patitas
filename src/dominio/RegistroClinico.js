const ListaEnlazada = require("../estructuras/ListaEnlazada");
class RegistroClinico {
  constructor() {
    this.historiales = new Map();
  }
  registrarAtencion(mascota, atencion) {
    if (!this.historiales.has(mascota))
      this.historiales.set(mascota, new ListaEnlazada());
    this.historiales.get(mascota).agregarAlFinal(atencion);
  }
  obtenerHistorial(mascota) {
    return this.historiales.get(mascota) || null;
  }
  obtenerMascotas() {
    return Array.from(this.historiales.keys());
  }
  obtenerTodasLasMascotas() {
    const salida = Object.create(null);
    for (const [nombre, lista] of this.historiales)
      salida[nombre] = lista.aArreglo();
    return salida;
  }
  ultimaVacunacion(mascota) {
    const historial = this.obtenerHistorial(mascota);
    if (!historial) return null;
    let ultima = null;
    // buscar devuelve la primera coincidencia: una condición acumuladora recorre
    // toda la cadena cronológica para conservar la última vacunación.
    historial.buscar((dato) => {
      if (/vacun/i.test(dato.motivo)) ultima = dato;
      return false;
    });
    return ultima;
  }
}
module.exports = RegistroClinico;
