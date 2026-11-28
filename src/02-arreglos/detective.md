# Actividad 2 — Detective de arreglos

| Línea | Código | Resultado | Por qué |
|---|---|---|---|
| 1 | `nums.push(4);` | ✅ `nums` queda `[1, 2, 3, 4]` | `const` no impide modificar el contenido. |
| 2 | `letras.length = 0;` | ✅ `letras` queda `[]` | Cambiar `length` a mano vacía el arreglo. |
| 3 | `console.log(x === y);` | ✅ Imprime `false` | Son dos arreglos distintos en memoria. |
| 4 | `console.log(dias[10]);` | ✅ Imprime `undefined` | Un índice inexistente no lanza error. |
| 5 | `console.log(typeof [1, 2, 3]);` | ✅ Imprime `"object"` | `typeof` nunca devuelve `"array"`. |
| 6 | `activos[5] = true;` | ✅ `[true, false, <3 empty items>, true]` | Asignar más allá del final estira el arreglo. |
| 7 | `console.log(activos.length);` | ✅ Imprime `6` | `length` = índice más alto + 1. |
