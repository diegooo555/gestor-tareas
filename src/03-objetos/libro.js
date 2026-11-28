// Actividad 1 — Mi primer objeto
const libro = {
  titulo: "Cien años de soledad",
  autor: "Gabriel García Márquez",
  anio: 1967,
  leido: true
};

console.log(libro.titulo);
console.log(libro.autor);
console.log(libro.anio);
console.log(libro.leido);

libro.genero = "Realismo mágico";
console.log(libro.genero);
delete libro.genero;
console.log(libro.genero); // undefined
