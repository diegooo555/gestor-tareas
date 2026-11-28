// Sesión 10 — Interfaces: modelando la Tarea
export {};

interface Tarea {
  readonly id: number;
  titulo: string;
  completada: boolean;
  prioridad: string;
  fechaLimite?: string; // propiedad opcional
}

let siguienteId = 1;

function crearTarea(titulo: string, prioridad: string): Tarea {
  return { id: siguienteId++, titulo, completada: false, prioridad };
}

function mostrarTarea(tarea: Tarea): void {
  const limite = tarea.fechaLimite ? ` (vence ${tarea.fechaLimite})` : "";
  console.log(`#${tarea.id} ${tarea.titulo} — prioridad ${tarea.prioridad}${limite}`);
}

const tareas: Tarea[] = [
  crearTarea("Entregar el taller de cálculo", "alta"),
  crearTarea("Leer el capítulo 3 de bases de datos", "media"),
  crearTarea("Organizar el escritorio", "baja")
];

tareas[0].fechaLimite = "2026-12-01";
// tareas[0].id = 99;
// ❌ Cannot assign to 'id' because it is a read-only property.

tareas.forEach(mostrarTarea);
