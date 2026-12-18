const Recepcion = require('./Recepcion');
const turnos = [
  ['Toby',480,'General','Control de vacunas'], ['Max',485,'General','Revisión de piel'],
  ['Luna',490,'Urgencia','Intoxicación'], ['Simón',500,'General','Corte de uñas'],
  ['Kira',505,'Urgencia','Herida en pata'], ['Nala',520,'General','Desparasitación'],
  ['Rocky',540,'Urgencia','Dificultad para respirar']
].map(([mascota,horaLlegada,tipo,motivo]) => ({mascota,horaLlegada,tipo,motivo,tutor:'Tutor de '+mascota}));
function simular(llegadas = turnos, alTerminar = () => {}) {
  const pendientes = [...llegadas].sort((a,b) => a.horaLlegada-b.horaLlegada);
  const recepcion = new Recepcion(); const atendidos = [];
  let indice = 0; let reloj = pendientes.length ? pendientes[0].horaLlegada : 0;
  while (indice < pendientes.length || !recepcion.estaVacia()) {
    if (recepcion.estaVacia() && indice < pendientes.length) reloj = Math.max(reloj,pendientes[indice].horaLlegada);
    while (indice < pendientes.length && pendientes[indice].horaLlegada <= reloj) recepcion.registrarLlegada(pendientes[indice++]);
    const turno = recepcion.llamarSiguiente();
    if (turno === null) continue;
    const atencion = {...turno,inicio:reloj,fin:reloj+20,espera:reloj-turno.horaLlegada};
    atendidos.push(atencion); reloj += 20; alTerminar(atencion);
  }
  const promedios = {};
  for (const tipo of ['Urgencia','General']) {
    let total = 0; let cantidad = 0;
    for (const turno of atendidos) if (turno.tipo === tipo) { total += turno.espera; cantidad++; }
    promedios[tipo] = cantidad ? total/cantidad : 0;
  }
  return {atendidos,promedios,recepcion};
}
function hora(minutos) { return String(Math.floor(minutos/60)).padStart(2,'0')+':'+String(minutos%60).padStart(2,'0'); }
function mostrarSimulacion(resultado) {
  for (const t of resultado.atendidos) console.log(t.mascota+' | llegada '+hora(t.horaLlegada)+' | inicio '+hora(t.inicio)+' | fin '+hora(t.fin)+' | espera '+t.espera+' min');
  for (const [tipo,promedio] of Object.entries(resultado.promedios)) console.log(tipo+': espera promedio '+promedio.toFixed(2)+' min');
}
if (require.main === module) mostrarSimulacion(simular());
module.exports = {simular,mostrarSimulacion,turnos,hora};
