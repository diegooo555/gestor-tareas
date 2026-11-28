// Sesión 14 — El Gestor de tareas, tipado de punta a punta
export {};

// Sesión 12 — tipo unión con literales
type Prioridad = "alta" | "media" | "baja";

// Sesión 10 — interfaces
interface Tarea {
  titulo: string;
  completada: boolean;
  prioridad: Prioridad;
}

// Sesión 11 — función tipada, con valor por defecto
function crearTarea(titulo: string, prioridad: Prioridad = "media"): Tarea {
  return { titulo, completada: false, prioridad };
}

// Sesión 13 — genéricos y promesas tipadas
function cargarTareas(): Promise<Tarea[]> {
  return new Promise(resolve => {
    setTimeout(() => resolve([
      crearTarea("Entregar el taller de cálculo", "alta"),
      crearTarea("Leer el capítulo 3 de bases de datos"),
      crearTarea("Organizar el escritorio", "baja"),
      crearTarea("Cerrar el bloque TypeScript", "alta")
    ]), 800);
  });
}

// Sesión 11 / Sesión 14 — DOM con strictNullChecks
function renderizarTarea(tarea: Tarea): void {
  const lista = document.querySelector("#lista-tareas");
  if (!lista) return; // obligatorio bajo strict: lista podría ser null
  const li = document.createElement("li");
  li.textContent = `${tarea.titulo} · ${tarea.prioridad}`;
  li.addEventListener("click", () => {
    tarea.completada = !tarea.completada;
    li.classList.toggle("completada");
  });
  lista.appendChild(li);
}

// Sesión 6 — agregar tareas desde el formulario
function conectarFormulario(): void {
  const input = document.querySelector<HTMLInputElement>("#input-tarea");
  const boton = document.querySelector<HTMLButtonElement>("#btn-agregar");
  if (!input || !boton) return;
  boton.addEventListener("click", () => {
    const titulo = input.value.trim();
    if (!titulo) return;
    renderizarTarea(crearTarea(titulo));
    input.value = "";
  });
}

// Sesión 13 — async/await tipado
async function iniciar(): Promise<void> {
  conectarFormulario();
  const tareas = await cargarTareas();
  tareas.forEach(renderizarTarea);
}

iniciar();
