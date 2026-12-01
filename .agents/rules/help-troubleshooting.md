---
description: Troubleshooting tab conventions: one question per article, answered directly, linking to the Guides steps
globs:
  - troubleshooting/**/*.mdx
alwaysApply: false
---

# Troubleshooting Layer Conventions

`troubleshooting/` holds question-and-answer articles. Each answers one question
a photographer types into search. Copy mechanics are in `help-mdx-copy.md`.
Article shape (intro, causes, support close) is the "Error and troubleshooting"
scenario and the troubleshooting phrasings in
`teams/marketing/projects/brand-voice/surfaces/help-centre.md`.

- `title` is the reader's question, sentence case, ending in `?`.
- `description` is the one-sentence answer or the cause.

## Overview

- `index.mdx` lists every question as one `<Card>` (title, local icon, short
  description) under short topic headings, such as viewing or downloading photos.
- The sidebar groups in `config/navigation/index.json` match the overview's
  topics, questions and order. When adding a question, add it to both.

## Cards

- Link the Guides article with a `<Card>` after the answer instead of
  repeating its steps. Use the same title and icon wherever you link the same
  article, and do not repeat a card across nearby sections.
- No inline article links, `## Related` lists or footer cards.

## Boundaries

- No feature walkthroughs. If the answer needs more than three steps, write a
  Guides article and link it.
- No internal causes (server errors, queue names, status codes). Describe
  what the photographer or client sees.
- No `<Steps>` unless the fix is sequential and has no Guides article.
- Do not publish an email address.
