# Actividad 2 — Detective de objetos

| Línea | Código | Resultado | Por qué |
|---|---|---|---|
| 1 | `persona.edad = 22;` | ✅ `edad` pasa a 22 | `const` permite modificar propiedades. |
| 2 | `persona.ciudad = "Tunja";` | ✅ Crea la propiedad `ciudad` | Asignar una propiedad nueva la crea. |
| 3 | `console.log(persona.correo);` | ✅ Imprime `undefined` | Una propiedad inexistente no lanza error. |
| 4 | `clon.nombre = "Carla";` | ✅ Modifica el objeto compartido | Los objetos se copian por referencia. |
| 5 | `console.log(persona.nombre);` | ✅ Imprime `"Carla"` | `clon` y `persona` son el mismo objeto. |
| 6 | `console.log(persona === clon);` | ✅ Imprime `true` | `===` compara referencias, y es la misma. |
| 7 | `console.log(persona.edad);` | ✅ Imprime `undefined` | `delete` eliminó la propiedad. |
