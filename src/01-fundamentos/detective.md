# Actividad 2 — Detective de JavaScript

| Línea | Código | Resultado | Por qué |
|---|---|---|---|
| 1 | `maxIntentos = 5;` | ❌ `TypeError: Assignment to constant variable.` | `const` no permite reasignar. |
| 2 | `var activo = false;` | ✅ Válida | `var` permite redeclarar el mismo nombre (mala práctica). |
| 3 | `let modo = "oscuro";` | ❌ `SyntaxError: Identifier 'modo' has already been declared` | `let` no permite redeclarar en el mismo bloque. |
| 4 | `let nombreUsuario = "carla07";` | ✅ Válida | `nombre_usuario` y `nombreUsuario` son nombres distintos. |
| 5 | `let IDIOMA = "en";` | ✅ Válida | JavaScript distingue mayúsculas de minúsculas: `IDIOMA` ≠ `idioma`. |
| 6 | `let 2fa = true;` | ❌ `SyntaxError: Invalid or unexpected token` | Un identificador no puede empezar con un número. |
| 7 | `console.log(typeof puntaje);` | ✅ Imprime `"undefined"` | `typeof` sobre una variable no declarada no lanza error. |
