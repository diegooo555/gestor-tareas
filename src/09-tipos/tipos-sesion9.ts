// Sesión 9 — ¿Por qué TypeScript? Tipos básicos
export {};

let titulo: string = "Entregar el taller de cálculo";
let duracionMinutos: number = 45;
let completada: boolean = false;
let titulosDeTareas: string[] = [
  "Entregar el taller de cálculo",
  "Leer el capítulo 3 de bases de datos",
  "Repasar tipos básicos"
];

// Errores provocados a propósito (ya corregidos) y el mensaje exacto de TypeScript:
//
// titulo = 42;
// ❌ Type 'number' is not assignable to type 'string'.
titulo = "Entregar el taller de física";

// duracionMinutos = "una hora";
// ❌ Type 'string' is not assignable to type 'number'.
duracionMinutos = 60;

// completada = "sí";
// ❌ Type 'string' is not assignable to type 'boolean'.
completada = true;

// titulosDeTareas.push(3);
// ❌ Argument of type 'number' is not assignable to parameter of type 'string'.
titulosDeTareas.push("Preparar la exposición de inglés");

console.log(titulo, duracionMinutos, completada, titulosDeTareas);
