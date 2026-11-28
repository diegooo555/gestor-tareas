// Sesión 3 — Objetos: cada tarea es un objeto
const tareas = [
  { titulo: "Entregar el taller de cálculo", completada: false, prioridad: "alta" },
  { titulo: "Leer el capítulo 3 de bases de datos", completada: false, prioridad: "media" },
  { titulo: "Organizar el escritorio", completada: true, prioridad: "baja" },
  { titulo: "Preparar la exposición de inglés", completada: false, prioridad: "alta" },
  { titulo: "Repasar objetos y desestructuración", completada: false, prioridad: "media" }
];

for (const tarea of tareas) {
  console.log(tarea.titulo, tarea.completada, tarea.prioridad);

  for (const [propiedad, valor] of Object.entries(tarea)) {
    console.log(`  ${propiedad}: ${valor}`);
  }
}
