// Demo data of the README screenshots (tools/screenshots.mjs), one file per interface language.
// STRINGS: English text used in screenshots.mjs → translation; a missing key stays in English. "board:" keys
// only apply to the board, where the text has to fit inside a shape.
export const STRINGS = {
  'Product launch': 'Lanzamiento del producto', 'Research': 'Investigación', 'User interviews': 'Entrevistas con usuarios',
  'Competitors': 'Competidores', 'Pricing': 'Precios', 'Positioning': 'Posicionamiento', 'Survey results': 'Resultados de la encuesta',
  'Product': 'Producto', 'MVP scope': 'Alcance del MVP', 'Must have': 'Imprescindible', 'Nice to have': 'Deseable', 'Beta testers': 'Testers beta',
  'Roadmap': 'Hoja de ruta', 'Risks': 'Riesgos', 'Timeline': 'Cronograma', 'Budget': 'Presupuesto', 'Launch post': 'Post de lanzamiento',
  'Draft by Friday': 'Borrador para el viernes', 'Newsletter': 'Boletín', 'Demo video': 'Video de demostración',
  'Team': 'Equipo', 'Design': 'Diseño', 'Engineering': 'Ingeniería', 'Support': 'Soporte',
  'Private beta — March': 'Beta privada — marzo', 'Public launch — May': 'Lanzamiento público — mayo',
  'Q1 goals': 'Objetivos del T1', 'Growth': 'Crecimiento', 'Sign-ups': 'Registros', 'Activation': 'Activación', 'Quality': 'Calidad',
  'Bug backlog': 'Bugs pendientes', 'Test coverage': 'Cobertura de pruebas',
  'Reading list': 'Lista de lectura', 'Books': 'Libros', 'Articles': 'Artículos', 'Talks': 'Charlas',
  'Sign-up flow': 'Flujo de registro', 'Visitor': 'Visitante', 'Sign up?': '¿Registro?', 'yes': 'sí', 'First project': 'Primer proyecto',
  'Send a reminder e-mail after 3 days': 'Enviar un correo de recordatorio a los 3 días',
  'Measure: time from sign-up to first project': 'Medir: tiempo desde el registro hasta el primer proyecto',
  'Home page wireframe': 'Wireframe de la página de inicio',
  'Code review': 'Revisión de código', 'Commit messages': 'Mensajes de commit', 'Meeting notes': 'Notas de reunión',
  'review': 'revisión', 'engineering': 'ingeniería', 'security': 'seguridad', 'writing': 'redacción', 'v1 – first draft': 'v1 – primer borrador',
  'Work': 'Trabajo', 'Clients': 'Clientes', 'Prompt library': 'Biblioteca de prompts',
  'Phase 1': 'Fase 1', 'Milestones': 'Hitos',
  'Add an examples section and make the instructions more direct.': 'Añade una sección de ejemplos y haz las instrucciones más directas.',  // request typed into the LLM assistant,
  'Draw the password recovery flow next to the sign-up.': "Dibuja el flujo de recuperación de contraseña junto al registro.",  // request typed into the LLM assistant of a board,
  'Add a branch with the launch risks and what to do about each one.': "Añade una rama con los riesgos del lanzamiento y qué hacer con cada uno.",  // request typed into the LLM assistant of a map
};

// the "Code review" skill: [named version, current text]
export const SKILL = [`---
name: code-review
description: Revisa un pull request en cuanto a corrección y claridad
---

# Revisión de código

## Cuándo usarlo

Cuando el usuario pida la revisión de un diff o de un pull request.

## Instrucciones

1. Lee el diff completo antes de comentar.
2. Informa primero de los bugs y, por último, del estilo.
`, `---
name: code-review
description: Revisa un pull request en cuanto a corrección, seguridad y claridad
---

# Revisión de código

## Cuándo usarlo

Cuando el usuario pida la revisión de un diff, de una rama o de un pull request.

## Instrucciones

1. Lee el **diff completo** antes de comentar.
2. Informa primero de los bugs, después de los problemas de seguridad y, por último, del estilo.
3. Para cada hallazgo, indica el \`archivo:línea\` y un escenario concreto de fallo.

> Nunca apruebes código que no hayas leído.

| Gravedad   | Significado                             |
|------------|-----------------------------------------|
| Crítico    | Pérdida de datos o fallo de seguridad   |
| Importante | Comportamiento incorrecto               |
| Menor      | Legibilidad                             |

## Lista de comprobación

- [x] Las pruebas cubren el cambio
- [ ] Rutas de error gestionadas
`];
