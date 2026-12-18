const Cola = require("../estructuras/Cola");
class Recepcion {
  constructor() {
    this.urgencias = new Cola();
    this.generales = new Cola();
  }
  registrarLlegada(turno) {
    if (!["Urgencia", "General"].includes(turno.tipo))
      throw new TypeError("Tipo de turno inválido");
    (turno.tipo === "Urgencia" ? this.urgencias : this.generales).encolar(
      turno,
    );
  }
  llamarSiguiente() {
    return this.urgencias.estaVacia()
      ? this.generales.desencolar()
      : this.urgencias.desencolar();
  }
  hayEsperando() {
    return !this.estaVacia();
  }
  obtenerProximo() {
    return this.urgencias.estaVacia()
      ? this.generales.verFrente()
      : this.urgencias.verFrente();
  }
  estadisticas() {
    return {
      urgenciasEsperando: this.urgencias.tamanio(),
      generalesEsperando: this.generales.tamanio(),
      totalEsperando: this.urgencias.tamanio() + this.generales.tamanio(),
    };
  }
  estaVacia() {
    return this.urgencias.estaVacia() && this.generales.estaVacia();
  }
}
module.exports = Recepcion;
