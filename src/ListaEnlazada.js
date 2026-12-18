const Nodo = require('./Nodo');
class ListaEnlazada {
  constructor() { this.cabeza = null; this.cola = null; this.tamanio = 0; }
  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);
    if (this.cola === null) this.cabeza = nuevo;
    else this.cola.siguiente = nuevo;
    this.cola = nuevo; this.tamanio++; return nuevo;
  }
  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato); nuevo.siguiente = this.cabeza;
    this.cabeza = nuevo; if (this.cola === null) this.cola = nuevo;
    this.tamanio++; return nuevo;
  }
  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) { callback(actual.dato); actual = actual.siguiente; }
  }
  aArreglo() { const datos = []; this.recorrer(dato => datos.push(dato)); return datos; }
  estaVacia() { return this.cabeza === null; }
  obtenerTamanio() { return this.tamanio; }
}
module.exports = ListaEnlazada;
