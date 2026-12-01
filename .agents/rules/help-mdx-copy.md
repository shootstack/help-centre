---
description: Copy mechanics for every MDX page in help-centre: frontmatter, terminology, bold labels, what stays out, components, links. Tone of voice is the help-centre surface in the Shootstack voice (teams/marketing/projects/brand-voice/surfaces/help-centre.md)
globs:
  - **/*.mdx
alwaysApply: false
---

# MDX Copy Conventions

Photographer pages are read by a photographer, usually mid-task. Write for
scanning, not for reading front to back. This file is the mechanics those
pages follow. How a page sounds is defined in
`teams/marketing/projects/brand-voice/surfaces/help-centre.md` (from the Shootstack workspace root).
Every page you write or rewrite gets a voice review: the person runs
`/ss-voice-review`, or you apply the checks in
`.agents/skills/ss-voice-review/SKILL.md` yourself. Tab-specific shapes live in
`help-guides.md`, `help-academy.md`, and `help-troubleshooting.md`.

## Frontmatter

- `title` is required. `description` is the sidebar tooltip and the search
  snippet: the outcome in at most 20 words. Wording is in the surface file.
- `sidebarTitle` when the sidebar needs a shorter label (`Overview`, `Status`).
- `mode: wide` for Academy pages (`sync-academy` sets it); `mode: custom`
  only for the home page.

## Terminology

- Diamond terms only: Gallery, Media folder, Project, Workspace, Contact,
  Photo, Favorites, Gallery share. Never album, collection, or client area.
- UI labels in **bold**, copied verbatim from `diamond-app/public/locales/en`.
  Never paraphrase a button. Bold is for controls the reader clicks and the
  screen or dialog they are on. Not for statuses, toasts, or messages.

## What stays out

What to leave out and when to quote UI text are the **Quoting the interface**
and **Limits** rows in
`teams/marketing/projects/brand-voice/surfaces/help-centre.md` (from the
workspace root). State a limit and what to do
instead, not the error string: `You can copy up to 500 photos at a time. For a
bigger set, copy it in a few rounds.`

## Lint

`npm run lint-guides` checks banned words, components, links, TODOs, and
descriptions for `guides/` only. Pages in `troubleshooting/` and `academy/`
rely on this rule.

## Components

| Need | Use |
|---|---|
| Two or more clicks in order | `<Steps>` with `<Step title="Action">` |
| Limit or constraint with a number | `<Note>` |
| Destructive action, placed directly before the step | `<Warning>` |
| Shortcut or faster path that exists in code | `<Tip>` |
| Links to sibling pages | `<Card>` in Troubleshooting; `<Card>` or a `## Related` list elsewhere |
| Troubleshooting causes and fixes | Visible `##` headings with short answer paragraphs |
| Screenshot | `<Frame>` with a light `<img className="block dark:hidden">` and a dark `<img className="hidden dark:block">` |

Do not use `<Info>`, `<Check>`, `<Tabs>`, `<CodeGroup>`, `<Expandable>`,
`<Accordion>`, `<AccordionGroup>`, or API components. No code blocks in
customer articles.

## Links and images

- Internal links are root-relative without extension:
  `/guides/projects/overview`. Never `../` or full URLs for internal pages.
- Images live in `assets/images/<tab>/<section>/` and always carry `alt` text that
  describes what is visible.
- A screenshot that does not exist yet is a commented `<Frame>` block starting
  with `{/* TODO screenshot:` so `mint broken-links` stays green.

## Boundaries

- No invented behavior. Every action, label, and limit on a photographer
  page traces to `diamond-app` or `diamond-server` code, or to a locale
  string.
- No `{/* TODO */}` left without a note of what is unverified.
- No OpenAPI, endpoint, or developer content anywhere in this repo.
