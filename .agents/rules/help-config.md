---
description: Site configuration conventions: docs.json is a thin shell that $refs config/ for branding, site settings, and navigation
globs:
  - docs.json
  - config/**/*.json
  - .mintignore
alwaysApply: false
---

# Config Layer Conventions

## Navigation

- Feature groups sit inside a wrapper group with `expanded: false`, because a
  top-level group cannot collapse. The first wrapper in a grouped tab repeats
  the tab name, and `style.css` hides its header. `interaction.drilldown`
  stays `false` so opening a group does not navigate.
- A new group goes in the wrapper it belongs to. An empty group fails
  `mint validate`, so add it with its first page.
- Troubleshooting groups follow `troubleshooting/index.mdx` in topic and order.
- Page entries are paths without extension. Every `.mdx` outside `.mintignore`
  must appear in navigation, or it is a hidden page.
- Redirects go in `config/site.json` as `{ "source", "destination" }` and are
  added whenever a page path changes.
- `branding.json` keeps `icons.library` on `lucide` for Mintlify's own chrome.
  Icons you choose (tabs, groups, cards, page icons) are paths under
  `/assets/icons/`, never Lucide names.
- `seo.indexing` stays `navigable`; hidden pages are not indexed.

## Boundaries

- `docs.json` stays a shell that `$ref`s `config/`. Do not put navigation,
  colors, or navbar content in it.
- Do not hand-edit the Academy `pages` list; `npm run sync-academy` owns it.
- Never create `mint.json`; it is deprecated.
- Custom domain, preview settings, and GitHub app wiring are dashboard tasks,
  not config edits.
