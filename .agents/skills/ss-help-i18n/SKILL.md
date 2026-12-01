---
name: ss-help-i18n
description: Keep help-centre pages translatable — page paths as keys, frontmatter fields, bold UI labels copied from product locales, and key health with `npm run i18n:audit`. Use when adding, moving, or removing pages, adding a language, or checking that bold labels match product English. The voice is in brand-voice/surfaces/help-centre.md; translated pages come from the translate tool (`tools/translate`).
---

# ss-help-i18n

Write English pages in the help-centre voice
(`teams/marketing/projects/brand-voice/surfaces/help-centre.md`) with `ss-copy-write`.
Target languages use `ss-copy-translate`, coverage uses `ss-copy-check`. Both run in the translate tool (`tools/translate`).

1. **The page path is the key.** `guides/projects/overview` is the key; a translation is the same path under `<lng>/`. A move or rename means updating navigation in `config/navigation/index.json`, internal links, and the diamond-app help catalog (`npm run sync-app-help`), then a hand-off listing the old and the new path.
2. **Frontmatter.** `title`, `sidebarTitle` and `description` are translated. `icon`, `mode` and `tag` are copied unchanged.
3. **Bold labels** are copied exactly from the product's English locale, never paraphrased. Labels in the photographer app come from `diamond-app/public/locales/en`. Labels the client sees on the gallery site (pages under `guides/gallery-shares/`) come from `diamond-site/public/locales/en`. Keyboard keys and partial labels are reported for review only.
4. **Audit.** Run `npm run i18n:audit` and read [STATE.md](docs/_generated/STATE.md) (generated, never hand-edit). It exits 1 today with six expected nl/de/fr Academy findings, because `academy/` is English-only while its lessons are in progress. Any other parity finding is drift. Unmatched bold labels are reported only.
5. **Hand off.** When English pages were added, changed, moved, or removed, end with a `Handoff: copy` block, as the `help-translations` rule says. Do not translate here.

## Adding a language

Only when a rollout is explicitly requested, never as a side effect of translation work.

- Add the language to `LANGUAGES` in `locale.js`.
- The translate tool applies the `<lng>/` pages, their navigation entry, and `snippets/home-content-<lng>.jsx`. Never create or seed them here. `sync-app-help` picks up the new language on its own.
- Run `npm run i18n:audit` and `npm run validate`.
