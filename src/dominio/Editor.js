const RegistroClinico = require("./RegistroClinico");
const Pila = require("../estructuras/Pila");
class Editor {
  constructor(registro = new RegistroClinico()) {
    this.registro = registro;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }
  guardar(accion) {
    this.pilaDeshacer.apilar(accion);
    this.pilaRehacer = new Pila();
  }
  agregar(mascota, atencion) {
    const existia = this.registro.historiales.has(mascota);
    this.registro.registrarAtencion(mascota, atencion);
    const lista = this.registro.obtenerHistorial(mascota);
    const nodo = lista.cola;
    this.guardar({
      tipo: "agregar",
      mascota,
      dato: atencion,
      revertir: () => {
        // Identidad de nodo: dos registros pueden compartir el mismo objeto dato.
        this.quitarNodo(lista, nodo);
        if (!existia) this.registro.historiales.delete(mascota);
      },
      aplicar: () => {
        if (!this.registro.historiales.has(mascota))
          this.registro.historiales.set(mascota, lista);
        nodo.siguiente = null;
        if (lista.cola) lista.cola.siguiente = nodo;
        else lista.cabeza = nodo;
        lista.cola = nodo;
        lista.tamanio++;
      },
    });
    return atencion;
  }
  quitarNodo(lista, nodo) {
    let anterior = null;
    let actual = lista.cabeza;
    while (actual !== null && actual !== nodo) {
      anterior = actual;
      actual = actual.siguiente;
    }
    if (actual === null)
      throw new Error("La acción ya no corresponde al historial");
    if (anterior) anterior.siguiente = actual.siguiente;
    else lista.cabeza = actual.siguiente;
    if (lista.cola === actual) lista.cola = anterior;
    lista.tamanio--;
    return anterior;
  }
  eliminar(mascota, condicion) {
    const lista = this.registro.obtenerHistorial(mascota);
    if (!lista) return null;
    let actual = lista.cabeza;
    while (actual !== null && !condicion(actual.dato))
      actual = actual.siguiente;
    if (actual === null) return null;
    const nodo = actual;
    const siguiente = nodo.siguiente;
    const anterior = this.quitarNodo(lista, nodo);
    this.guardar({
      tipo: "eliminar",
      mascota,
      dato: nodo.dato,
      revertir: () => {
        nodo.siguiente = siguiente;
        if (anterior) anterior.siguiente = nodo;
        else lista.cabeza = nodo;
        if (siguiente === null) lista.cola = nodo;
        lista.tamanio++;
      },
      aplicar: () => this.quitarNodo(lista, nodo),
    });
    return nodo.dato;
  }
  deshacer() {
    const accion = this.pilaDeshacer.desapilar();
    if (!accion) return null;
    accion.revertir();
    this.pilaRehacer.apilar(accion);
    return accion;
  }
  rehacer() {
    const accion = this.pilaRehacer.desapilar();
    if (!accion) return null;
    accion.aplicar();
    this.pilaDeshacer.apilar(accion);
    return accion;
  }
}
module.exports = Editor;
