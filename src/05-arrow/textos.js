// Actividad 1 — Mi primera arrow function
const formatearTexto = texto => texto.trim().toUpperCase();
const esLarga = texto => texto.length > 10;

console.log(formatearTexto("  hola mundo  "));
console.log(esLarga("corto"));
console.log(esLarga("gestor de tareas"));
console.log(esLarga("diez letra"));
