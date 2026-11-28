// Sesión 6 — DOM y eventos
const crearTarea = (titulo, prioridad = "media") =>
  ({ titulo, completada: false, prioridad });

const lista = document.querySelector("#lista-tareas");

const renderizarTarea = tarea => {
  const item = document.createElement("li");
  item.textContent = tarea.titulo;
  item.addEventListener("click", () => {
    tarea.completada = !tarea.completada;
    item.classList.toggle("completada");
  });
  lista.appendChild(item);
};

const tareas = [
  crearTarea("Entregar el taller de cálculo", "alta"),
  crearTarea("Leer el capítulo 3 de bases de datos", "media"),
  crearTarea("Organizar el escritorio", "baja"),
  crearTarea("Preparar la exposición de inglés", "alta"),
  crearTarea("Repasar DOM y eventos")
];

tareas.forEach(renderizarTarea);

const input = document.querySelector("#input-tarea");
document.querySelector("#btn-agregar").addEventListener("click", () => {
  renderizarTarea(crearTarea(input.value));
  input.value = "";
});

// Actividad 1 — Mi primer elemento
const agregarItem = texto => {
  const item = document.createElement("li");
  item.textContent = texto;
  document.querySelector("#mi-lista").appendChild(item);
};

agregarItem("Primer elemento");
agregarItem("Segundo elemento");
agregarItem("Tercer elemento");
