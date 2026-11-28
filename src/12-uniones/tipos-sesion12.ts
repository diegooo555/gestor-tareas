// Sesión 12 — Uniones y tipos literales
export {};

type Prioridad = "alta" | "media" | "baja";

interface Tarea {
  readonly id: number;
  titulo: string;
  completada: boolean;
  prioridad: Prioridad;
  fechaLimite?: string;
}

let siguienteId: number = 1;

function crearTarea(titulo: string, prioridad: Prioridad = "media"): Tarea {
  return { id: siguienteId++, titulo, completada: false, prioridad };
}

function colorPorPrioridad(prioridad: Prioridad): string {
  if (prioridad === "alta") return "urgente";
  if (prioridad === "media") return "normal";
  return "tranquila"; // TypeScript sabe que aquí solo puede ser "baja"
}

const tareas: Tarea[] = [
  crearTarea("Entregar el taller de cálculo", "alta"),
  crearTarea("Leer el capítulo 3 de bases de datos"),
  crearTarea("Organizar el escritorio", "baja")
];

// crearTarea("Llamar al banco", "crítica");
// ❌ Argument of type '"crítica"' is not assignable to parameter of type 'Prioridad'.

tareas.forEach(t => console.log(`${t.titulo} → ${colorPorPrioridad(t.prioridad)}`));
