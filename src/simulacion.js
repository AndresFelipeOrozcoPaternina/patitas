const Recepcion = require("./Recepcion");
const turnos = [
  ["Toby", 480, "General", "Control de vacunas"],
  ["Max", 485, "General", "Revisión de piel"],
  ["Luna", 490, "Urgencia", "Intoxicación"],
  ["Simón", 500, "General", "Corte de uñas"],
  ["Kira", 505, "Urgencia", "Herida en pata"],
  ["Nala", 520, "General", "Desparasitación"],
  ["Rocky", 540, "Urgencia", "Dificultad para respirar"],
].map(([mascota, horaLlegada, tipo, motivo]) => ({
  mascota,
  horaLlegada,
  tipo,
  motivo,
  tutor: "Tutor de " + mascota,
}));
function simular(llegadas = turnos, alTerminar = () => {}) {
  const pendientes = [...llegadas].sort(
    (a, b) => a.horaLlegada - b.horaLlegada,
  );
  const recepcion = new Recepcion();
  const atendidos = [];
  let indice = 0;
  let reloj = pendientes.length ? pendientes[0].horaLlegada : 0;
  while (indice < pendientes.length || !recepcion.estaVacia()) {
    if (recepcion.estaVacia() && indice < pendientes.length)
      reloj = Math.max(reloj, pendientes[indice].horaLlegada);
    while (
      indice < pendientes.length &&
      pendientes[indice].horaLlegada <= reloj
    )
      recepcion.registrarLlegada(pendientes[indice++]);
    const turno = recepcion.llamarSiguiente();
    if (turno === null) continue;
    const atencion = {
      ...turno,
      inicio: reloj,
      fin: reloj + 20,
      espera: reloj - turno.horaLlegada,
    };
    atendidos.push(atencion);
    reloj += 20;
    alTerminar(atencion);
  }
  const promedios = {};
  for (const tipo of ["Urgencia", "General"]) {
    let total = 0;
    let cantidad = 0;
    for (const turno of atendidos)
      if (turno.tipo === tipo) {
        total += turno.espera;
        cantidad++;
      }
    promedios[tipo] = cantidad ? total / cantidad : 0;
  }
  return { atendidos, promedios, recepcion };
}
function hora(minutos) {
  return (
    String(Math.floor(minutos / 60)).padStart(2, "0") +
    ":" +
    String(minutos % 60).padStart(2, "0")
  );
}
function mostrarSimulacion(resultado) {
  console.table(
    resultado.atendidos.map((t, i) => ({
      Orden: i + 1,
      Mascota: t.mascota,
      Tipo: t.tipo,
      Llegada: hora(t.horaLlegada),
      Inicio: hora(t.inicio),
      Fin: hora(t.fin),
      Espera: t.espera + " min",
    })),
  );
  for (const [tipo, promedio] of Object.entries(resultado.promedios))
    console.log(tipo + ": espera promedio " + promedio.toFixed(2) + " min");
}
function simularIntegrada() {
  const Editor = require("./Editor");
  const editor = new Editor();
  const correcciones = [];
  let errorSimulado = false;
  const resultado = simular(turnos, (turno) => {
    const atencion = {
      fecha: "06/06",
      motivo: turno.motivo,
      veterinario: "Dra. Ríos",
      costo: 60000,
      inicio: turno.inicio,
      fin: turno.fin,
    };
    if (!errorSimulado) {
      editor.agregar("Mascota equivocada", atencion);
      editor.deshacer();
      correcciones.push(
        "Atención de " +
          turno.mascota +
          " asignada por error: deshacer y registrar en la mascota correcta.",
      );
      errorSimulado = true;
    }
    editor.agregar(turno.mascota, atencion);
  });
  return { ...resultado, editor, registro: editor.registro, correcciones };
}
function llamarConAviso(recepcion, imprimir = console.log) {
  const turno = recepcion.llamarSiguiente();
  if (turno === null)
    imprimir("Sala de espera vacía: no hay turnos pendientes.");
  return turno;
}
if (require.main === module) {
  const resultado = simularIntegrada();
  mostrarSimulacion(resultado);
  for (const mensaje of resultado.correcciones) console.log(mensaje);
  require("./reporte").mostrarReporte(resultado.registro);
  llamarConAviso(resultado.recepcion);
}
module.exports = {
  simular,
  mostrarSimulacion,
  simularIntegrada,
  llamarConAviso,
  turnos,
  hora,
};
