# Actividad 2 — Detective de arrow functions

| Línea | Código | Resultado | Por qué |
|---|---|---|---|
| 1 | `console.log(doble(5));` | ✅ Imprime `10` | Retorno implícito de `n * 2`. |
| 2 | `console.log(crear("Ana"));` | ✅ Imprime `undefined` | `{ nombre }` se lee como bloque, no como objeto. |
| 3 | `console.log(crearBien("Ana"));` | ✅ Imprime `{ nombre: "Ana" }` | Los paréntesis lo convierten en valor. |
| 4 | `console.log(numeros.map(n => n*n));` | ✅ Imprime `[1, 4, 9]` | `map` transforma cada elemento. |
| 5 | `console.log(numeros.filter(n => n>5));` | ✅ Imprime `[]` | Ninguno cumple la condición. |
| 6 | `o1.mostrar();` | ✅ Imprime `undefined` | La arrow function no tiene su propio `this`. |
| 7 | `o2.mostrar();` | ✅ Imprime `10` | La función tradicional toma `this` del objeto. |
