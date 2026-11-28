# gestor-tareas

Proyecto del curso **Electiva - PWA (UPTC)**: un Gestor de tareas construido sesión a sesión, de JavaScript a TypeScript.

## Estructura

| Carpeta | Sesión | Tema |
|---|---|---|
| `src/01-fundamentos` | 1 | Variables, tipos de datos y palabras reservadas |
| `src/02-arreglos` | 2 | Arreglos |
| `src/03-objetos` | 3 | Objetos y desestructuración |
| `src/04-funciones` | 4 | Strings y funciones |
| `src/05-arrow` | 5 | Arrow functions |
| `src/06-dom` | 6 | DOM y eventos |
| `src/07-async` | 7 | Asincronía |
| `src/08-modulos` | 8 | Módulos — entrega final Bloque 1 |
| `src/09-tipos` | 9 | Tipos básicos de TypeScript |
| `src/10-interfaces` | 10 | Interfaces: modelando la Tarea |
| `src/11-funciones` | 11 | Funciones tipadas |
| `src/12-uniones` | 12 | Uniones y tipos literales |
| `src/13-genericos` | 13 | Genéricos y async tipado |
| `src/14-strict` | 14 | tsconfig y modo estricto — entrega final Bloque 2 |

## Uso

Sesiones 1–5 (consola):

```bash
node src/03-objetos/tareas.js
```

Sesiones 6–8 (navegador): abrir el `index.html` de la carpeta con un servidor local
(los módulos ES de la Sesión 8 no cargan desde `file://`).

Bloque TypeScript:

```bash
npm install
npm run build   # compila src/**/*.ts a dist/ con "strict": true
```

La versión final tipada se abre en `public/index.html`, que carga `dist/14-strict/tareas.js`.
