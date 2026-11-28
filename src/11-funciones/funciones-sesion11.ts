// Sesión 11 — Funciones tipadas
export {};

interface Tarea {
  readonly id: number;
  titulo: string;
  completada: boolean;
  prioridad: string;
  fechaLimite?: string;
}

let siguienteId: number = 1;

// Se usa un valor por defecto (y no un parámetro opcional) porque toda tarea
// necesita una prioridad: así la función siempre devuelve una Tarea completa
// sin tener que manejar un posible undefined.
function crearTarea(titulo: string, prioridad: string = "media"): Tarea {
  return { id: siguienteId++, titulo, completada: false, prioridad };
}

function recorrerTareas(tareas: Tarea[], accion: (tarea: Tarea) => void): void {
  tareas.forEach(accion);
}

function renderizarTarea(tarea: Tarea): void {
  const lista = document.querySelector("#lista-tareas");
  if (!lista) return; // querySelector puede devolver null: hay que comprobarlo
  const item = document.createElement("li");
  item.textContent = tarea.titulo;
  lista.appendChild(item);
}

const tareas: Tarea[] = [
  crearTarea("Entregar el taller de cálculo", "alta"),
  crearTarea("Leer el capítulo 3 de bases de datos"),
  crearTarea("Organizar el escritorio", "baja")
];

recorrerTareas(tareas, tarea => console.log(tarea.titulo));

if (typeof document !== "undefined") {
  recorrerTareas(tareas, renderizarTarea);
}
