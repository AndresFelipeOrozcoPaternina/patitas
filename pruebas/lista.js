const Lista = require("../src/estructuras/ListaEnlazada");
const { verificar } = require("./ayudas");
for (const metodo of ["agregarAlInicio", "agregarAlFinal"]) {
  const lista = new Lista();
  verificar(lista, []);
  const esperados = [];
  for (const dato of ["A", "B", "C"]) {
    lista[metodo](dato);
    if (metodo === "agregarAlInicio") esperados.unshift(dato);
    else esperados.push(dato);
    verificar(lista, esperados);
  }
}
console.log("OK: seis casos de inserción");
