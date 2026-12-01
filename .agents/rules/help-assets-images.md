---
description: Static asset conventions for help-centre/assets/: brand files, Hugeicons, and article screenshots
globs:
  - assets/**/*
alwaysApply: false
---

# Assets and Images Conventions

Everything static lives under `assets/`; the README has the folder layout.

- Logo and favicon are SVG, referenced only from `docs.json` and
  `config/branding.json` by root path. The names are inverted: `logo/light.svg`
  is for dark backgrounds, `logo/dark.svg` for light ones. The font in
  `assets/fonts/` is also referenced from `config/branding.json`.
- Icons in `assets/icons/` are stroke-rounded Hugeicons SVGs copied from
  `@hugeicons-pro/core-stroke-rounded`, the same set diamond-app renders. They use
  a `0 0 24 24` viewBox and `stroke="oklch(0.552 0.016 285.938)"`, the app's
  `muted-foreground` (zinc-500), the same in light and dark. Do not use
  `currentColor`: Mintlify loads these files as images, so it would render black.
  The file name is the Hugeicons export in kebab-case without the `Icon` suffix
  (`Album01Icon` → `album-01.svg`). Reference them as `/assets/icons/<name>.svg`
  on navigation, cards, and page `icon` fields. Mintlify's built-in chrome stays
  Lucide; only icons you set explicitly use this folder.
- Screenshots are captured with the `ss-screenshots` skill (`tools/screenshots`),
  which owns quality, crop, demo data, and the email policy. Keep alt text and the
  `-dark` pair as `help-mdx-copy.md` says.
- Screenshot names: `<article>-<task>-<n>.webp` for light and
  `<article>-<task>-<n>-dark.webp` for dark. Replacing a screenshot keeps the
  same filenames, so the MDX does not change.
- No images embedded from external CDNs in articles.
- No real client names, emails, or photos. Use demo workspace data.
