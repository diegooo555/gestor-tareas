# Actividad 2 — Detective de DOM y eventos

| Línea | Código | Resultado | Por qué |
|---|---|---|---|
| 1 | `console.log(titulo.textContent);` | ✅ Imprime el texto de `#titulo` | El elemento existe. |
| 2 | `console.log(fantasma.textContent);` | ❌ `TypeError: Cannot read properties of null` | `querySelector` devolvió `null`. |
| 3 | `console.log(items.map(...));` | ❌ `TypeError: items.map is not a function` | Un `NodeList` no tiene `map`. |
| 4 | `items.forEach(li => li.classList.toggle("activa"));` | ✅ Válida | `NodeList` sí tiene `forEach`. |
| 5 | `titulo.textContent = 42;` | ✅ Válida | `textContent` convierte el valor a texto. |
| 6 | `console.log(titulo.textContent);` | ✅ Imprime `"42"` (string) | Se guardó como texto. |
| 7 | `document.querySelector("#tampoco").appendChild(item);` | ❌ `TypeError: Cannot read properties of null` | `#tampoco` no existe. |
