// Sesión 8 — Módulos: lógica del Gestor de tareas
export const crearTarea = (titulo, prioridad = "media") =>
  ({ titulo, completada: false, prioridad });

export const renderizarTarea = tarea => {
  const lista = document.querySelector("#lista-tareas");
  const item = document.createElement("li");
  item.textContent = tarea.titulo;
  item.addEventListener("click", () => {
    tarea.completada = !tarea.completada;
    item.classList.toggle("completada");
  });
  lista.appendChild(item);
};

export const cargarTareas = () =>
  new Promise(resolve => {
    setTimeout(() => {
      resolve([
        crearTarea("Entregar el taller de cálculo", "alta"),
        crearTarea("Leer el capítulo 3 de bases de datos", "media"),
        crearTarea("Organizar el escritorio", "baja"),
        crearTarea("Preparar la exposición de inglés", "alta"),
        crearTarea("Aprender módulos")
      ]);
    }, 1000);
  });
