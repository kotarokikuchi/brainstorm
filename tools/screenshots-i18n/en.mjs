// Demo data of the README screenshots (tools/screenshots.mjs), one file per interface language.
// the "Code review" skill: [named version, current text]
export const SKILL = [`---
name: code-review
description: Review a pull request for correctness and clarity
---

# Code review

## When to use

When the user asks for a review of a diff or a pull request.

## Instructions

1. Read the whole diff before commenting.
2. Report bugs first, style last.
`, `---
name: code-review
description: Review a pull request for correctness, security and clarity
---

# Code review

## When to use

When the user asks for a review of a diff, a branch or a pull request.

## Instructions

1. Read the **whole diff** before commenting.
2. Report bugs first, then security issues, style last.
3. For each finding, give the \`file:line\` and a concrete failure scenario.

> Never approve code you did not read.

| Severity  | Meaning                    |
|-----------|----------------------------|
| Critical  | Data loss or security hole |
| Important | Wrong behaviour            |
| Minor     | Readability                |

## Checklist

- [x] Tests cover the change
- [ ] Error paths handled
`];
