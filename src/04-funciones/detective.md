# Actividad 2 — Detective de funciones

| Línea | Código | Resultado | Por qué |
|---|---|---|---|
| 1 | `const resultado = saludar("Ana");` | ✅ Imprime `Hola, Ana` | La función imprime por dentro. |
| 2 | `console.log(resultado);` | ✅ Imprime `undefined` | `saludar` no tiene `return`. |
| 3 | `console.log(sumar(2));` | ✅ Imprime `NaN` | `b` queda `undefined`; `2 + undefined` es `NaN`. |
| 4 | `console.log(sumar("2", 3));` | ✅ Imprime `"23"` | Con un string, `+` concatena. |
| 5 | `console.log(texto.toUpperCase());` | ✅ Imprime `"HOLA"` | Devuelve un string nuevo. |
| 6 | `console.log(texto);` | ✅ Imprime `"Hola"` | Los strings son inmutables. |
| 7 | `saludarDesconocida();` | ❌ `ReferenceError: saludarDesconocida is not defined` | La función no existe. |
