const Cola = require('./Cola');
class Recepcion {
  constructor() { this.urgencias = new Cola(); this.generales = new Cola(); }
  registrarLlegada(turno) {
    if (!['Urgencia','General'].includes(turno.tipo)) throw new TypeError('Tipo de turno inválido');
    (turno.tipo === 'Urgencia' ? this.urgencias : this.generales).encolar(turno);
  }
  llamarSiguiente() { return this.urgencias.estaVacia() ? this.generales.desencolar() : this.urgencias.desencolar(); }
  estaVacia() { return this.urgencias.estaVacia() && this.generales.estaVacia(); }
}
module.exports = Recepcion;
