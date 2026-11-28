// Sesión 7 — Asincronía: carga simulada de tareas
const crearTarea = (titulo, prioridad = "media") =>
  ({ titulo, completada: false, prioridad });

const lista = document.querySelector("#lista-tareas");
const estado = document.querySelector("#estado");

const renderizarTarea = tarea => {
  const item = document.createElement("li");
  item.textContent = tarea.titulo;
  item.addEventListener("click", () => {
    tarea.completada = !tarea.completada;
    item.classList.toggle("completada");
  });
  lista.appendChild(item);
};

const cargarTareas = () =>
  new Promise(resolve => {
    setTimeout(() => {
      resolve([
        crearTarea("Entregar el taller de cálculo", "alta"),
        crearTarea("Leer el capítulo 3 de bases de datos", "media"),
        crearTarea("Organizar el escritorio", "baja"),
        crearTarea("Preparar la exposición de inglés", "alta"),
        crearTarea("Repasar promesas y async/await")
      ]);
    }, 1000);
  });

const iniciar = async () => {
  console.log("Cargando tareas...");
  estado.textContent = "Cargando tareas...";
  const tareas = await cargarTareas();
  tareas.forEach(renderizarTarea);
  estado.textContent = "";
};

const input = document.querySelector("#input-tarea");
document.querySelector("#btn-agregar").addEventListener("click", () => {
  renderizarTarea(crearTarea(input.value));
  input.value = "";
});

iniciar();
