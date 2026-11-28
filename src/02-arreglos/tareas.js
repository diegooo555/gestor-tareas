// Sesión 2 — Arreglos: el Gestor de tareas con arreglos paralelos
const titulos = [
  "Entregar el taller de cálculo",
  "Leer el capítulo 3 de bases de datos",
  "Organizar el escritorio",
  "Preparar la exposición de inglés",
  "Repasar arreglos en JavaScript"
];
const completadas = [false, false, true, false, false];
const prioridades = ["alta", "media", "baja", "alta", "media"];

for (const titulo of titulos) {
  console.log(titulo);
}

// Recorrido de los tres arreglos a la vez usando el índice
for (let i = 0; i < titulos.length; i++) {
  console.log(titulos[i], completadas[i], prioridades[i]);
}
