---
description: Home page and theme override conventions: index.mdx custom layout, root CSS overrides, and search.js, sidebar.js and locale.js entry hooks
globs:
  - index.mdx
  - home.css
  - style.css
  - academy.css
  - search.js
  - sidebar.js
  - snippets/home-content*.jsx
  - locale.js
  - snippets/home-academy.jsx
  - snippets/home-guide-grid.jsx
alwaysApply: false
---

# Home Page and Theme Conventions

The home page is a `mode: custom` MDX layout built with Tailwind classes.
Mintlify loads every root-level `.css` and `.js` file automatically, so they
need no registration. The file layout is in `README.md`.

## Patterns

- Icons are paths in `assets/icons/`, set with
  `<Icon src="/assets/icons/<name>.svg" />`. No Lucide names.
- `index.mdx` only composes the page. A snippet cannot import another
  snippet, and a capitalized tag inside a snippet is read as a Mintlify
  component, so `HomeAcademyFeature` receives `renderVideo` and an `icon`
  element from the page. Keep helpers inside the exported component;
  Mintlify drops other declarations in a snippet file. These snippets are
  home-only.
- Guide cards come from `homeGuides` in `snippets/home-content.jsx`, one per
  Guides wrapper title (`Gallery delivery`, `Contact management`,
  `Productivity`, `Settings`). Each card lists its feature groups as
  `topics`; a new feature group goes into its wrapper's `topics`, not a new
  card. Card images are `assets/images/home/<card>.webp` (and `-dark`), from
  the `corner` template in `tools/screenshots`
  (`recipes/help-centre/home.mjs`); recapture them there instead of cropping
  in CSS.
- Use `<div role="navigation">` for link rows; Mintlify drops `<nav>` from MDX.
- `sidebar.js` inserts a footer of external links in
  `.almond-nav-bottom-section` above the theme switch. Add a link in its
  `EXTERNAL_LINKS` list; the footer style lives in `style.css`.
- CSS overrides use `!important` only where the theme already sets the
  property.

## Boundaries

- No content in `index.mdx` beyond entry points; articles live in the tabs.
- No feature-specific CSS in `style.css`; Academy styling stays in
  `academy.css`, and a new feature file gets its own `<name>.css`.
- Do not replace Mintlify's search; `search.js` only hooks its entry button.
- Do not add a fourth root JS file (`search.js`, `sidebar.js`, and
  `locale.js` exist) without a comment explaining what it hooks.
  `eslint.config.js` is editor tooling and is listed in `.mintignore`.
