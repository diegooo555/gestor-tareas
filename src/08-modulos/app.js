// Sesión 8 — Punto de entrada: importa y arranca todo
import { crearTarea, cargarTareas, renderizarTarea } from "./tareas.js";

const iniciar = async () => {
  const tareas = await cargarTareas();
  tareas.forEach(renderizarTarea);
};

const input = document.querySelector("#input-tarea");
document.querySelector("#btn-agregar").addEventListener("click", () => {
  renderizarTarea(crearTarea(input.value));
  input.value = "";
});

iniciar();
