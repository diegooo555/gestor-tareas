// Sesión 13 — Genéricos y async tipado
export {};

type Prioridad = "alta" | "media" | "baja";

interface Tarea {
  readonly id: number;
  titulo: string;
  completada: boolean;
  prioridad: Prioridad;
}

let siguienteId: number = 1;

function crearTarea(titulo: string, prioridad: Prioridad = "media"): Tarea {
  return { id: siguienteId++, titulo, completada: false, prioridad };
}

// Función genérica: devuelve el primer elemento de un arreglo de cualquier tipo
function primero<T>(elementos: T[]): T | undefined {
  return elementos[0];
}

function cargarTareas(): Promise<Tarea[]> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        crearTarea("Aprender genéricos", "alta"),
        crearTarea("Repasar promesas tipadas")
      ]);
    }, 1000);
  });
}

async function iniciar(): Promise<void> {
  const tareas = await cargarTareas(); // tareas: Tarea[]
  tareas.forEach(tarea => console.log(tarea.titulo));
  console.log("Primera:", primero(tareas)?.titulo);
}

iniciar();
