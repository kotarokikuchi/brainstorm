// Demo data of the README screenshots (tools/screenshots.mjs) in Russian.
// STRINGS: English text used in screenshots.mjs → translation; a missing key stays in English. "board:" keys
// only apply to the board, where the text has to fit inside a shape.
export const STRINGS = {
  'Product launch': 'Запуск продукта', 'Research': 'Исследования', 'User interviews': 'Интервью с пользователями',
  'Competitors': 'Конкуренты', 'Pricing': 'Цены', 'Positioning': 'Позиционирование', 'Survey results': 'Результаты опроса',
  'Product': 'Продукт', 'MVP scope': 'Состав MVP', 'Must have': 'Обязательно', 'Nice to have': 'Желательно', 'Beta testers': 'Бета-тестеры',
  'Roadmap': 'Дорожная карта', 'Risks': 'Риски', 'Timeline': 'Сроки', 'Budget': 'Бюджет', 'Marketing': 'Маркетинг',
  'Landing page': 'Лендинг', 'board:Landing page': 'Лендинг', 'Launch post': 'Пост о запуске', 'Draft by Friday': 'Черновик к пятнице',
  'Newsletter': 'Рассылка', 'Demo video': 'Деморолик', 'Team': 'Команда', 'Design': 'Дизайн', 'Engineering': 'Разработка', 'Support': 'Поддержка',
  'Private beta — March': 'Закрытая бета — март', 'Public launch — May': 'Публичный запуск — май',
  'Q1 goals': 'Цели на I квартал', 'Growth': 'Рост', 'Sign-ups': 'Регистрации', 'Activation': 'Активация', 'Quality': 'Качество',
  'Bug backlog': 'Бэклог багов', 'Test coverage': 'Покрытие тестами',
  'Reading list': 'Список для чтения', 'Books': 'Книги', 'Articles': 'Статьи', 'Talks': 'Доклады',
  'Sign-up flow': 'Регистрация', 'Visitor': 'Посетитель', 'Sign up?': 'Аккаунт?', 'yes': 'да', 'no': 'нет',
  'Onboarding': 'Онбординг', 'First project': 'Первый проект',
  'Send a reminder e-mail after 3 days': 'Напомнить письмом через 3 дня',
  'Measure: time from sign-up to first project': 'Измеряем: время от регистрации до первого проекта',
  'Home page wireframe': 'Вайрфрейм главной страницы',
  'Code review': 'Ревью кода', 'Commit messages': 'Сообщения коммитов', 'Meeting notes': 'Заметки со встреч',
  'review': 'ревью', 'engineering': 'разработка', 'security': 'безопасность', 'writing': 'тексты', 'v1 – first draft': 'v1 – первый черновик',
  'Work': 'Работа', 'Clients': 'Клиенты', 'Personal': 'Личное', 'Prompt library': 'Библиотека промптов',
  'Phase 1': 'Этап 1', 'Milestones': 'Вехи',
  'Add an examples section and make the instructions more direct.': 'Добавь раздел с примерами и сделай инструкции более прямыми.',  // request typed into the LLM assistant,
  'Draw the password recovery flow next to the sign-up.': "Нарисуй сценарий восстановления пароля рядом с регистрацией.",  // request typed into the LLM assistant of a board,
  'Add a branch with the launch risks and what to do about each one.': "Добавь ветку с рисками запуска и тем, что делать с каждым из них.",  // request typed into the LLM assistant of a map
};

// the "Code review" skill: [named version, current text]
export const SKILL = [`---
name: code-review
description: Проверяет пул-реквест на корректность и понятность
---

# Ревью кода

## Когда использовать

Когда пользователь просит сделать ревью диффа или пул-реквеста.

## Инструкции

1. Прочитайте весь дифф, прежде чем комментировать.
2. Сначала сообщайте о багах, о стиле — в последнюю очередь.
`, `---
name: code-review
description: Проверяет пул-реквест на корректность, безопасность и понятность
---

# Ревью кода

## Когда использовать

Когда пользователь просит сделать ревью диффа, ветки или пул-реквеста.

## Инструкции

1. Прочитайте **весь дифф**, прежде чем комментировать.
2. Сначала сообщайте о багах, затем о проблемах безопасности, о стиле — в последнюю очередь.
3. Для каждого замечания укажите \`файл:строка\` и конкретный сценарий сбоя.

> Никогда не одобряйте код, который вы не прочитали.

| Серьёзность | Значение                     |
|-------------|------------------------------|
| Критично    | Потеря данных или уязвимость |
| Важно       | Неправильное поведение       |
| Мелочь      | Читаемость                   |

## Чек-лист

- [x] Тесты покрывают изменение
- [ ] Ошибочные сценарии обработаны
`];
