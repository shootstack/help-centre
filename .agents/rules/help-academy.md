---
description: Academy tab conventions: the lesson catalog in snippets/academy-lessons.js is the source of truth; pages, sidebar tags, and navigation are generated
globs:
  - academy/**/*.mdx
  - snippets/academy-lessons.js
  - snippets/academy-grid.jsx
  - snippets/academy-video.jsx
  - scripts/sync-academy.mjs
  - academy.css
alwaysApply: false
---

# Academy Layer Conventions

`academy/` holds video lessons. The workflow (edit the catalog, run
`npm run sync-academy`, then write the body) is in `AGENTS.md`. The sync
overwrites the overview list, the `tag` field, and the Academy page order.

- Catalog entry: `{ slug, title, description, duration, thumbnail?, thumbnailDark?, preview? }`.
  `slug` is kebab-case and unique; `duration` is `m:ss` or `mm:ss`;
  thumbnails are `/assets/` paths; `preview` is a boolean.
- Lesson body: the `<AcademyVideo src poster captions label />` embed from
  `snippets/academy-video.jsx` (video and `.vtt` captions in
  `assets/videos/academy/`), then `## What you'll learn` as three short bullets.
- Keep lessons short: a video and what it covers. Step-by-step instructions
  belong in Guides; link there instead.
- Do not remove the `academy-lessons:start` / `end` markers in `academy/index.mdx`.
- `academy-grid.jsx` is layout only. Lesson data always arrives via props.
