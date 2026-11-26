// Demo data of the README screenshots (tools/screenshots.mjs), one file per interface language.
// STRINGS: English text used in screenshots.mjs → translation; a missing key stays in English. "board:" keys
// only apply to the board, where the text has to fit inside a shape.
export const STRINGS = {
  'Product launch': 'Lançamento do produto', 'Research': 'Pesquisa', 'User interviews': 'Entrevistas com usuários',
  'Competitors': 'Concorrentes', 'Pricing': 'Preços', 'Positioning': 'Posicionamento', 'Survey results': 'Resultados do questionário',
  'Product': 'Produto', 'MVP scope': 'Escopo do MVP', 'Must have': 'Essencial', 'Nice to have': 'Desejável', 'Beta testers': 'Testadores beta',
  'Risks': 'Riscos', 'Timeline': 'Cronograma', 'Budget': 'Orçamento', 'Launch post': 'Post de lançamento', 'Draft by Friday': 'Rascunho até sexta',
  'Demo video': 'Vídeo de demonstração', 'Team': 'Equipe', 'Engineering': 'Engenharia', 'Support': 'Suporte',
  'Private beta — March': 'Beta fechado — março', 'Public launch — May': 'Lançamento público — maio',
  'Q1 goals': 'Metas do 1º trimestre', 'Growth': 'Crescimento', 'Sign-ups': 'Cadastros', 'Activation': 'Ativação', 'Quality': 'Qualidade',
  'Bug backlog': 'Backlog de bugs', 'Test coverage': 'Cobertura de testes',
  'Reading list': 'Lista de leitura', 'Books': 'Livros', 'Articles': 'Artigos', 'Talks': 'Palestras',
  'Sign-up flow': 'Fluxo de cadastro', 'Visitor': 'Visitante', 'Sign up?': 'Cadastra?', 'yes': 'sim', 'no': 'não', 'First project': 'Primeiro projeto',
  'Send a reminder e-mail after 3 days': 'Enviar um e-mail de lembrete após 3 dias',
  'Measure: time from sign-up to first project': 'Medir: tempo do cadastro até o primeiro projeto',
  'Home page wireframe': 'Wireframe da página inicial',
  'Code review': 'Revisão de código', 'Commit messages': 'Mensagens de commit', 'Meeting notes': 'Notas de reunião',
  'review': 'revisão', 'engineering': 'engenharia', 'security': 'segurança', 'writing': 'escrita', 'v1 – first draft': 'v1 – primeiro rascunho',
  'Work': 'Trabalho', 'Clients': 'Clientes', 'Personal': 'Pessoal', 'Prompt library': 'Biblioteca de prompts',
  'Phase 1': 'Fase 1', 'Milestones': 'Marcos',
  'Add an examples section and make the instructions more direct.': 'Acrescente uma seção de exemplos e deixe as instruções mais diretas.',  // request typed into the LLM assistant,
  'Draw the password recovery flow next to the sign-up.': "Desenhe o fluxo de recuperação de senha ao lado do cadastro.",  // request typed into the LLM assistant of a board,
  'Add a branch with the launch risks and what to do about each one.': "Acrescente um ramo com os riscos do lançamento e o que fazer com cada um.",  // request typed into the LLM assistant of a map
};

// the "Code review" skill: [named version, current text]
export const SKILL = [`---
name: code-review
description: Revisa um pull request quanto a correção e clareza
---

# Revisão de código

## Quando usar

Quando o usuário pedir a revisão de um diff ou de um pull request.

## Instruções

1. Leia o diff inteiro antes de comentar.
2. Relate primeiro os bugs e, por último, o estilo.
`, `---
name: code-review
description: Revisa um pull request quanto a correção, segurança e clareza
---

# Revisão de código

## Quando usar

Quando o usuário pedir a revisão de um diff, de um branch ou de um pull request.

## Instruções

1. Leia o **diff inteiro** antes de comentar.
2. Relate primeiro os bugs, depois os problemas de segurança e, por último, o estilo.
3. Para cada achado, informe o \`arquivo:linha\` e um cenário concreto de falha.

> Nunca aprove código que você não leu.

| Severidade | Significado                          |
|------------|--------------------------------------|
| Crítico    | Perda de dados ou falha de segurança |
| Importante | Comportamento errado                 |
| Menor      | Legibilidade                         |

## Checklist

- [x] Os testes cobrem a mudança
- [ ] Caminhos de erro tratados
`];
