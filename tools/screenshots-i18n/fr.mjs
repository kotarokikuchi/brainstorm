// Demo data of the README screenshots (tools/screenshots.mjs), one file per interface language.
// STRINGS: English text used in screenshots.mjs → translation; a missing key stays in English. "board:" keys
// only apply to the board, where the text has to fit inside a shape.
export const STRINGS = {
  'Product launch': 'Lancement du produit', 'Research': 'Recherche', 'User interviews': 'Entretiens utilisateurs',
  'Competitors': 'Concurrents', 'Pricing': 'Tarifs', 'Positioning': 'Positionnement', 'Survey results': 'Résultats du sondage',
  'Product': 'Produit', 'MVP scope': 'Périmètre du MVP', 'Must have': 'Indispensable', 'Nice to have': 'Souhaitable', 'Beta testers': 'Bêta-testeurs',
  'Roadmap': 'Feuille de route', 'Risks': 'Risques', 'Timeline': 'Calendrier',
  'Landing page': 'Page de destination', 'board:Landing page': 'Page d’accueil', 'Launch post': 'Article de lancement',
  'Draft by Friday': 'Brouillon pour vendredi', 'Demo video': 'Vidéo de démo', 'Team': 'Équipe', 'Engineering': 'Ingénierie',
  'Private beta — March': 'Bêta privée — mars', 'Public launch — May': 'Lancement public — mai',
  'Q1 goals': 'Objectifs du T1', 'Growth': 'Croissance', 'Sign-ups': 'Inscriptions', 'Quality': 'Qualité',
  'Bug backlog': 'Backlog de bugs', 'Test coverage': 'Couverture de tests',
  'Reading list': 'Liste de lecture', 'Books': 'Livres', 'Talks': 'Conférences',
  'Sign-up flow': 'Parcours d’inscription', 'Visitor': 'Visiteur', 'Sign up?': 'Inscrit ?', 'yes': 'oui', 'no': 'non',
  'Onboarding': 'Prise en main', 'First project': 'Premier projet',
  'Send a reminder e-mail after 3 days': 'Envoyer un e-mail de rappel après 3 jours',
  'Measure: time from sign-up to first project': 'Mesurer : délai entre l’inscription et le premier projet',
  'Home page wireframe': 'Maquette de la page d’accueil',
  'Code review': 'Revue de code', 'Commit messages': 'Messages de commit', 'Meeting notes': 'Notes de réunion',
  'review': 'revue', 'engineering': 'ingénierie', 'security': 'sécurité', 'writing': 'rédaction', 'v1 – first draft': 'v1 – premier jet',
  'Work': 'Travail', 'Personal': 'Personnel', 'Prompt library': 'Bibliothèque de prompts',
  'Milestones': 'Jalons',
  'Add an examples section and make the instructions more direct.': 'Ajoute une section d’exemples et rends les instructions plus directes.',  // request typed into the LLM assistant,
  'Draw the password recovery flow next to the sign-up.': "Dessine le parcours de récupération du mot de passe à côté de l’inscription.",  // request typed into the LLM assistant of a board,
  'Add a branch with the launch risks and what to do about each one.': "Ajoute une branche avec les risques du lancement et ce qu’il faut faire pour chacun.",  // request typed into the LLM assistant of a map
};

// the "Code review" skill: [named version, current text]
export const SKILL = [`---
name: code-review
description: Passe en revue une pull request pour en vérifier l’exactitude et la clarté
---

# Revue de code

## Quand l’utiliser

Lorsque l’utilisateur demande la revue d’un diff ou d’une pull request.

## Instructions

1. Lisez tout le diff avant de commenter.
2. Signalez d’abord les bugs, le style en dernier.
`, `---
name: code-review
description: Passe en revue une pull request pour en vérifier l’exactitude, la sécurité et la clarté
---

# Revue de code

## Quand l’utiliser

Lorsque l’utilisateur demande la revue d’un diff, d’une branche ou d’une pull request.

## Instructions

1. Lisez **tout le diff** avant de commenter.
2. Signalez d’abord les bugs, puis les problèmes de sécurité, le style en dernier.
3. Pour chaque constat, indiquez le \`fichier:ligne\` et un scénario d’échec concret.

> N’approuvez jamais du code que vous n’avez pas lu.

| Gravité   | Signification                          |
|-----------|----------------------------------------|
| Critique  | Perte de données ou faille de sécurité |
| Important | Comportement incorrect                 |
| Mineur    | Lisibilité                             |

## Liste de contrôle

- [x] Les tests couvrent la modification
- [ ] Chemins d’erreur gérés
`];
