// Sesión 4 — Strings y funciones
function crearTarea(titulo, prioridad = "media") {
  return { titulo, completada: false, prioridad };
}

function mostrarTarea(tarea) {
  console.log(`${tarea.titulo} — prioridad ${tarea.prioridad}`);
}

const tareas = [
  crearTarea("Entregar el taller de cálculo", "alta"),
  crearTarea("Leer el capítulo 3 de bases de datos", "media"),
  crearTarea("Organizar el escritorio", "baja"),
  crearTarea("Preparar la exposición de inglés", "alta"),
  crearTarea("Repasar strings y funciones") // usa la prioridad por defecto
];

for (const tarea of tareas) {
  mostrarTarea(tarea);
}
