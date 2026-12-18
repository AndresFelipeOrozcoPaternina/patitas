const RegistroClinico = require("./RegistroClinico");
function crearRegistro() {
  const registro = new RegistroClinico();
  const filas = [
    ["Lola", "02/02", "Vacunación anual", "Dra. Ríos", 85000],
    ["Lola", "15/03", "Control de peso", "Dr. Gómez", 40000],
    ["Lola", "20/05", "Limpieza dental", "Dra. Ríos", 150000],
    ["Toby", "10/01", "Consulta por cojera", "Dr. Gómez", 60000],
    ["Toby", "12/01", "Radiografía de pata", "Dr. Gómez", 120000],
    ["Toby", "05/04", "Vacunación anual", "Dra. Ríos", 85000],
    ["Mía", "18/02", "Esterilización", "Dra. Ríos", 280000],
    ["Mía", "25/02", "Control posquirúrgico", "Dra. Ríos", 0],
  ];
  for (const [mascota, fecha, motivo, veterinario, costo] of filas)
    registro.registrarAtencion(mascota, { fecha, motivo, veterinario, costo });
  return registro;
}
module.exports = { crearRegistro };
