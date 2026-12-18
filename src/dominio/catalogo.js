const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 },
          ],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: "Limpieza dental",
          servicios: [{ nombre: "Con anestesia", precio: 150000 }],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};
function contarServicios(categoria) {
  let total = categoria.servicios.length;
  for (const hija of categoria.subcategorias) total += contarServicios(hija);
  return total;
}
function listarCatalogo(categoria, nivel = 0, imprimir = console.log) {
  imprimir("  ".repeat(nivel) + categoria.nombre);
  for (const servicio of categoria.servicios)
    imprimir(
      "  ".repeat(nivel + 1) +
        servicio.nombre +
        ": $" +
        servicio.precio.toLocaleString("es-CO"),
    );
  for (const hija of categoria.subcategorias)
    listarCatalogo(hija, nivel + 1, imprimir);
}
function profundidad(categoria) {
  let maxima = 0;
  for (const hija of categoria.subcategorias)
    maxima = Math.max(maxima, profundidad(hija));
  return 1 + maxima;
}
function crearCatalogoExtendido() {
  const copia = structuredClone(catalogo);
  copia.subcategorias[0].subcategorias[0].subcategorias.push({
    nombre: "Oftalmología",
    servicios: [{ nombre: "Examen ocular", precio: 100000 }],
    subcategorias: [],
  });
  return copia;
}
if (require.main === module) {
  listarCatalogo(catalogo);
  console.log(
    "Servicios:",
    contarServicios(catalogo),
    "Niveles:",
    profundidad(catalogo),
  );
  const extendido = crearCatalogoExtendido();
  listarCatalogo(extendido);
  console.log(
    "Extendido: servicios",
    contarServicios(extendido),
    "niveles",
    profundidad(extendido),
  );
}
function buscarServicio(categoria, nombre) {
  for (const servicio of categoria.servicios)
    if (servicio.nombre === nombre) return servicio;
  for (const hija of categoria.subcategorias) {
    const encontrado = buscarServicio(hija, nombre);
    if (encontrado !== null) return encontrado;
  }
  return null;
}
function rutaDeServicio(categoria, nombre) {
  for (const servicio of categoria.servicios)
    if (servicio.nombre === nombre) return [categoria.nombre, servicio.nombre];
  for (const hija of categoria.subcategorias) {
    const ruta = rutaDeServicio(hija, nombre);
    if (ruta !== null) return [categoria.nombre, ...ruta];
  }
  return null;
}
function sumarPrecios(categoria) {
  let total = 0;
  for (const servicio of categoria.servicios) total += servicio.precio;
  for (const hija of categoria.subcategorias) total += sumarPrecios(hija);
  return total;
}
function precioPaquete(categoria) {
  return sumarPrecios(categoria) * 0.9;
}
function serviciosEnRango(categoria, min, max) {
  const resultado = [];
  function visitar(actual) {
    for (const servicio of actual.servicios)
      if (servicio.precio >= min && servicio.precio <= max)
        resultado.push(servicio);
    for (const hija of actual.subcategorias) visitar(hija);
  }
  visitar(categoria);
  return resultado;
}
module.exports = {
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
  sumarPrecios,
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  crearCatalogoExtendido,
};
