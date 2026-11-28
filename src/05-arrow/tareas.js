// Sesión 5 — Arrow functions
const crearTarea = (titulo, prioridad = "media") =>
  ({ titulo, completada: false, prioridad });

const mostrarTarea = tarea =>
  console.log(`${tarea.titulo} — prioridad ${tarea.prioridad}`);

const tareas = [
  crearTarea("Entregar el taller de cálculo", "alta"),
  crearTarea("Leer el capítulo 3 de bases de datos", "media"),
  crearTarea("Organizar el escritorio", "baja"),
  crearTarea("Preparar la exposición de inglés", "alta"),
  crearTarea("Repasar arrow functions")
];

const tareasPendientes = tareas.filter(t => !t.completada);
const titulosDeTareas = tareas.map(t => t.titulo);

tareas.forEach(mostrarTarea);
console.log("Pendientes:", tareasPendientes.length);
console.log("Títulos:", titulosDeTareas);
