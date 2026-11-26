// Demo data of the README screenshots (tools/screenshots.mjs) in Paraguayan Guarani (avañe'ẽ).
// Machine translation, not yet reviewed by a native speaker. Keys left out stay in English on purpose
// (Roadmap, Marketing, Landing page, Newsletter, Onboarding: the loanword is what a Paraguayan team says).
export const STRINGS = {
  'Product launch': 'Producto lanzamiento', 'Research': 'Tembikuaareka', 'User interviews': 'Poruhára entrevista',
  'Competitors': 'Competencia', 'Pricing': 'Tepy', 'Positioning': 'Posicionamiento', 'Survey results': 'Encuesta resultado',
  'Product': 'Producto', 'MVP scope': 'MVP alcance', 'Must have': 'Tekotevẽva', 'Nice to have': 'Iporãva oĩrõ', 'Beta testers': 'Testers beta',
  'Risks': 'Riesgo', 'Timeline': 'Cronograma', 'Budget': 'Presupuesto', 'Launch post': 'Lanzamiento post',
  'Draft by Friday': 'Borrador arapoteĩ peve', 'Demo video': "Ta'ãngamýi demo",
  'Team': 'Equipo', 'Design': 'Diseño', 'Engineering': 'Ingeniería', 'Support': 'Pytyvõ',
  'Private beta — March': 'Beta ñemi — jasyapy', 'Public launch — May': 'Lanzamiento público — jasypo',
  'Q1 goals': 'Jehupytyrã T1', 'Growth': 'Kakuaa', 'Sign-ups': 'Registro', 'Activation': 'Activación', 'Quality': 'Calidad',
  'Bug backlog': 'Bug backlog', 'Test coverage': 'Test cobertura',
  'Reading list': "Moñe'ẽrã rysýi", 'Books': 'Aranduka', 'Articles': 'Artículo', 'Talks': 'Charla',
  'Sign-up flow': 'Registro rape', 'Visitor': 'Mbohupa', 'Sign up?': '¿Registro?', 'yes': 'heẽ', 'no': 'nahániri',
  'First project': 'Proyecto peteĩha',
  'Send a reminder e-mail after 3 days': "Emondo ñanduti veve mandu'arã 3 ára rire",
  'Measure: time from sign-up to first project': "Eha'ã: aravo registro guive proyecto peteĩha peve",
  'Home page wireframe': 'Kuatiarogue ñepyrũha wireframe',
  'Code review': 'Código jehechajey', 'Commit messages': 'Commit marandu', 'Meeting notes': 'Aty jehaipy',
  'review': 'jehechajey', 'engineering': 'ingeniería', 'security': 'tekorosã', 'writing': 'jehai', 'v1 – first draft': 'v1 – borrador peteĩha',
  'Work': "Mba'apo", 'Clients': 'Clientekuéra', 'Personal': 'Personal', 'Prompt library': 'Prompt aty',
  'Phase 1': 'Fase 1', 'Milestones': 'Hitos',
  'Add an examples section and make the instructions more direct.': 'Emoĩ peteĩ vore techapyrã rehegua ha emyesakã porãve umi instrucción.',  // request typed into the LLM assistant,
  'Draw the password recovery flow next to the sign-up.': "Embosako'i ñe'ẽñemi jevy rape registro ykére.",  // request typed into the LLM assistant of a board,
  'Add a branch with the launch risks and what to do about each one.': "Emoĩ peteĩ takã oguerekóva umi kyhyjerã ñemoñepyrũ rehegua ha mba'épa ojejapóta peteĩteĩ rehe.",  // request typed into the LLM assistant of a map
};

// the "Code review" skill: [named version, current text]
export const SKILL = [`---
name: code-review
description: Ohechajey peteĩ pull request oĩporãpa ha hesakãpa
---

# Código jehechajey

## Araka'épa ojeporu

Poruhára ojerure jave peteĩ diff térã peteĩ pull request jehechajey.

## Instrucciones

1. Emoñe'ẽ diff oĩmbáva ehai mboyve je'erei.
2. Emombe'u raẽ umi bug, ha ipahápe estilo.
`, `---
name: code-review
description: Ohechajey peteĩ pull request oĩporãpa, hekorosãpa ha hesakãpa
---

# Código jehechajey

## Araka'épa ojeporu

Poruhára ojerure jave peteĩ diff, peteĩ branch térã peteĩ pull request jehechajey.

## Instrucciones

1. Emoñe'ẽ **diff oĩmbáva** ehai mboyve je'erei.
2. Emombe'u raẽ umi bug, upéi tekorosã apañuái, ha ipahápe estilo.
3. Mba'e ejuhúva ñavo, ehai \`marandurenda:línea\` ha peteĩ techapyrã hesakãva mba'éichapa ojavy.

> Araka'eve ani emoneĩ código neremoñe'ẽiva.

| Gravedad   | He'iséva                                   |
|------------|--------------------------------------------|
| Crítico    | Mba'ekuaarã okañy térã tekorosã ojavy      |
| Importante | Oiko vai                                   |
| Menor      | Hasy oñemoñe'ẽ hag̃ua                       |

## Checklist

- [x] Oĩ test ñemoambuépe g̃uarã
- [ ] Código oñangareko jejavýre
`];
