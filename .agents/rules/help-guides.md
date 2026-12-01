---
description: Guides tab conventions: one collapsible sidebar group per core feature, Overview first, step-by-step task articles
globs:
  - guides/**/*.mdx
  - .agents/skills/ss-guides-architecture/maps/*.md
alwaysApply: false
---

# Guides Layer Conventions

`guides/` holds step-by-step guides. One collapsible sidebar group per core
feature, one folder per group, one article per job. Plan a section with the
`ss-guides-architecture` skill; write an article with the
`ss-guides-article` skill. Copy mechanics are in `help-mdx-copy.md`; tone of
voice in `teams/marketing/projects/brand-voice/surfaces/help-centre.md`.

- Folder name is the plural UI label in kebab-case (`media-folders`, not
  `photo-folders`). The group name in navigation is the same label in
  sentence case.
- `overview.mdx` has `title: <Feature>` and `sidebarTitle: Overview`.
- Task articles have `title: <Verb + object>` (`Upload photos`) and a one- or
  two-word `sidebarTitle`.
- 3-6 articles per group. Above that, propose a nested group.
- `.agents/skills/ss-guides-architecture/maps/<section>.md` is the approved
  article map for a group. It is mint-ignored and is the brief every article
  in that group follows.

## Patterns

Overview shape, in this order: intro (what it is, where it lives, what a
photographer uses it for), create, open, rename, other single-click changes,
delete, "Inside a …" list of sub-surfaces owned by other groups, `## Related`.

Task article shape: one or two intro sentences (what the job is for and when
you do it), one H2 per job, `## Related`. Open an H2 with one sentence only
when it tells the reader something the heading doesn't (when in the shoot,
or why it matters for the client). Otherwise go straight to the steps.

- `<Note>` holds one limit a photographer plans around: how many, how big,
  how often (25 folders per project, 500 photos per batch, 100 MB per file),
  then the way out. Skip field validation such as name length, and safety
  caps nobody reaches in normal use. Phrasings are in
  `teams/marketing/projects/brand-voice/surfaces/help-centre.md`.
- `<Tip>` only for a shortcut or faster path that exists in code. No other
  callouts.
- No tables of options.
- `npm run lint-guides` (also part of `npm run validate`) enforces the
  mechanical side: frontmatter, step counts, delete `<Warning>`, the
  `## Related` link count, screenshot paths, banned components, word budgets.
  Whether it sounds natural is checked by the `ss-voice-review` skill.

## Navigation

Register each new page in `config/navigation/index.json` as `help-config.md`
describes: Overview first, then the article map's order.

## Boundaries

- No article for a capability that is not in the diamond-app UI. Check the
  group's "Do not document" list before adding one.
- A photographer article may name what the client sees in one sentence.
  It does not walk the client's screen.
- No duplication of another group's feature: name it and link it.
- No Q&A sections or video embeds; questions belong to Troubleshooting,
  videos to Academy. `<Accordion>` is not used on any tab.
