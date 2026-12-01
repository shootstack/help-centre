---
description: English help copy is written in help-centre. Translated pages are applied here from tools/translate, never hand-edited.
alwaysApply: true
---

# Translations

Paths in backticks are from the Shootstack workspace root.

- Write English here. The `nl/`, `de/` and `fr/` pages, their navigation entries, and `snippets/home-content-<lng>.jsx` are applied from `tools/translate`. Never edit them in this repo, not even to fix a typo.
- Bold UI labels in a translation come from diamond-app's locale for that language, not from a paraphrase written here.
- When a change adds, changes, moves, or removes English pages, end with a `Handoff: copy` block (format in `tools/translate/AGENTS.md`).
- Page keys, bold-label sources, adding a language, and `npm run i18n:audit` are the [`ss-help-i18n` skill](../skills/ss-help-i18n/SKILL.md).
