const { execFileSync } = require("node:child_process");
const path = require("node:path");
const pruebas = [
  "nodos",
  "lista",
  "correcciones",
  "registro",
  "cola",
  "recepcion",
  "editor",
  "integracion",
  "catalogo",
  "busquedas-catalogo",
  "recursion-lista",
  "consultas",
];
let fallas = 0;
for (const nombre of pruebas) {
  try {
    execFileSync(process.execPath, [path.join(__dirname, nombre + ".js")], {
      encoding: "utf8",
      stdio: "pipe",
    });
    console.log("OK: " + nombre);
  } catch (error) {
    fallas++;
    console.error("FALLA: " + nombre + "\n" + (error.stderr || error.message));
  }
}
console.log(
  pruebas.length - fallas + "/" + pruebas.length + " grupos aprobados",
);
if (fallas) process.exitCode = 1;
