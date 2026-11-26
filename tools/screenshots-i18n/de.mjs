// Demo data of the README screenshots (tools/screenshots.mjs), one file per interface language.
// STRINGS: English text used in screenshots.mjs → translation; a missing key stays in English. "board:" keys
// only apply to the board, where the text has to fit inside a shape.
export const STRINGS = {
  'Product launch': 'Produkteinführung', 'Research': 'Recherche', 'User interviews': 'Nutzerinterviews',
  'Competitors': 'Wettbewerber', 'Pricing': 'Preisgestaltung', 'Positioning': 'Positionierung', 'Survey results': 'Umfrageergebnisse',
  'Product': 'Produkt', 'MVP scope': 'MVP-Umfang', 'Must have': 'Unverzichtbar', 'Nice to have': 'Wünschenswert', 'Beta testers': 'Betatester',
  'Risks': 'Risiken', 'Timeline': 'Zeitplan', 'Landing page': 'Landingpage', 'Launch post': 'Launch-Beitrag',
  'Draft by Friday': 'Entwurf bis Freitag', 'Demo video': 'Demovideo', 'Engineering': 'Entwicklung',
  'Private beta — March': 'Geschlossene Beta – März', 'Public launch — May': 'Öffentlicher Start – Mai',
  'Q1 goals': 'Q1-Ziele', 'Growth': 'Wachstum', 'Sign-ups': 'Registrierungen', 'Activation': 'Aktivierung', 'Quality': 'Qualität',
  'Bug backlog': 'Bug-Backlog', 'Test coverage': 'Testabdeckung',
  'Reading list': 'Leseliste', 'Books': 'Bücher', 'Articles': 'Artikel', 'Talks': 'Vorträge',
  'Sign-up flow': 'Registrierungsablauf', 'Visitor': 'Besucher', 'Sign up?': 'Konto?', 'yes': 'ja', 'no': 'nein', 'First project': 'Erstes Projekt',
  'Send a reminder e-mail after 3 days': 'Nach 3 Tagen eine Erinnerungs-E-Mail senden',
  'Measure: time from sign-up to first project': 'Messen: Zeit von der Registrierung bis zum ersten Projekt',
  'Home page wireframe': 'Wireframe der Startseite',
  'Code review': 'Code-Review', 'Commit messages': 'Commit-Nachrichten', 'Meeting notes': 'Besprechungsnotizen',
  'engineering': 'entwicklung', 'security': 'sicherheit', 'writing': 'schreiben', 'v1 – first draft': 'v1 – erster Entwurf',
  'Work': 'Arbeit', 'Clients': 'Kunden', 'Personal': 'Privat', 'Prompt library': 'Prompt-Bibliothek',
  'Milestones': 'Meilensteine',
  'Add an examples section and make the instructions more direct.': 'Füge einen Abschnitt mit Beispielen hinzu und formuliere die Anweisungen direkter.',  // request typed into the LLM assistant,
  'Draw the password recovery flow next to the sign-up.': "Zeichne den Ablauf zur Passwort-Wiederherstellung neben die Registrierung.",  // request typed into the LLM assistant of a board,
  'Add a branch with the launch risks and what to do about each one.': "Füge einen Zweig mit den Risiken des Launches hinzu und was jeweils zu tun ist.",  // request typed into the LLM assistant of a map
};

// the "Code review" skill: [named version, current text]
export const SKILL = [`---
name: code-review
description: Prüft einen Pull Request auf Korrektheit und Verständlichkeit
---

# Code-Review

## Wann verwenden

Wenn der Nutzer um das Review eines Diffs oder eines Pull Requests bittet.

## Anweisungen

1. Lies den gesamten Diff, bevor du kommentierst.
2. Melde zuerst Bugs, den Stil zuletzt.
`, `---
name: code-review
description: Prüft einen Pull Request auf Korrektheit, Sicherheit und Verständlichkeit
---

# Code-Review

## Wann verwenden

Wenn der Nutzer um das Review eines Diffs, eines Branches oder eines Pull Requests bittet.

## Anweisungen

1. Lies den **gesamten Diff**, bevor du kommentierst.
2. Melde zuerst Bugs, dann Sicherheitsprobleme, den Stil zuletzt.
3. Nenne zu jedem Befund \`Datei:Zeile\` und ein konkretes Fehlerszenario.

> Gib niemals Code frei, den du nicht gelesen hast.

| Schweregrad | Bedeutung                          |
|-------------|------------------------------------|
| Kritisch    | Datenverlust oder Sicherheitslücke |
| Wichtig     | Falsches Verhalten                 |
| Gering      | Lesbarkeit                         |

## Checkliste

- [x] Tests decken die Änderung ab
- [ ] Fehlerpfade behandelt
`];
