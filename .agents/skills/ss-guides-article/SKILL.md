---
name: ss-guides-article
description: Writes one photographer Guides article (MDX) in the step-by-step pattern, researched from diamond-app, and registers it in the Guides tab. Use when writing or rewriting a feature Overview or a task guide in guides/.
---

# Guides article

Write one article. One article, one job. If the section has no article map yet, ask the user to plan it with `ss-guides-architecture` (`.agents/skills/ss-guides-architecture/SKILL.md`), or confirm scope with them.

## Inputs

- Section and slug, for example `projects`, `overview`.
- Type: `overview` (first article of a group) or `task` (one job).
- Brief: `.agents/skills/ss-guides-architecture/maps/<section>.md`. Take `title`, `sidebarTitle`, H2 outline, and cross-links from it. Maps no longer carry a `description`: write it to the frontmatter rule in `.agents/rules/help-mdx-copy.md`.

## Workflow

### 1. Read the brief and the voice

Read the article block in the brief. Read the core voice files (`voice.md`, `tone.md`, `mechanics.md`, and `naming.md` in `teams/marketing/projects/brand-voice/`, from the Shootstack workspace root), then `surfaces/help-centre.md` in full: what differs, where drift starts, and the standard phrasings you will copy into the draft. The brief holds structure only, so take every label from your own research. A label goes in the article because the reader clicks it.

### 2. Research the feature in code

Always research in `teams/engineering/projects/diamond-app`, even when a brief exists. Labels change; the brief may be stale. Hand it to a fresh read-only subagent when you can. Scope it to this article's jobs, not the whole feature. For each job, report:

- Purpose (from UI copy, or "none in UI"), trigger and where it sits, dialog labels, result, limits with the number, and what looks related but is not in the UI.
- UI strings verbatim, with the JSON path in `public/locales/en`, each tagged control, screen, status, toast, or message.
- A file path for every claim. For seeded filters or sorts, the diamond-server helpers too.

Use only claims with a path. If the research cannot find a control, it does not exist for this article. The output is a fact sheet, not an outline: most of it (toasts, statuses, errors, empty states) stays out of the article.

### 3. Write

Follow the shape in `.agents/rules/help-guides.md` and one existing article in the same group (or `guides/media-folders/overview.mdx`). Order H2s the way a photographer meets them: create, open, change, delete. Copy the standard phrasings from `help-centre.md`. Write the description, intro, and each H2 opener last, against "Where drift starts". Unverified detail gets `{/* TODO: ... */}` in place, never a guess.

### 4. Add screenshot placeholders

Add a commented `<Frame>` placeholder (`help-mdx-copy.md`, "Links and images") under each step where a screenshot would show the control, and under single-click actions that are hard to find. Paths and names are in `help-assets-images.md`; `npm run lint-guides` checks them. Comment-only placeholders keep `mint validate` and `mint broken-links` green. To publish one later: save both WebP files, remove the comment markers and the `TODO` line.

### 5. Register in navigation

In `config/navigation/index.json`, find the Guides tab, then the nested `group` inside the wrapper whose name matches the section UI label. Wrappers and groups are in `help-config.md`. Append `guides/<section>/<slug>` in sidebar order from the brief, Overview first. A new group goes inside its wrapper's `pages`, with `expanded: false` and this article as its only page. Never add a top-level group. If the article replaces a page at another path, add a redirect in `config/site.json`.

Then run `npm run sync-app-help`. It updates `src/integrations/help-centre/helpCentreArticles.json` in diamond-app (engineering's repo, found via `registry.json`). List that file as changed in the report.

### 6. Voice review

Run the review in `.agents/skills/ss-voice-review/SKILL.md` on the article. Apply the rewrites you agree with. Keep labels verbatim and facts unchanged. If a rewrite needs an unverified fact, keep the sentence and add a `{/* TODO: ... */}`.

### 7. Verify and report

Run `npm run validate` and `npm run broken-links` from the repo root. `validate` checks the Academy and app-help catalogs, then runs `lint-guides`, then `mint validate`. `lint-guides` covers the mechanical rules (banned words, bold statuses, quoted messages, missing delete warnings, step counts, screenshot paths, sentence case, budgets, description shape). Fix anything reported, then check by hand:

- [ ] Every bold label is a control or screen, verbatim in the locale JSON path from research.
- [ ] Every action and limit traces to a path; every limit says what to do about it.
- [ ] No documented control is in the brief's "Do not document" list.
- [ ] The page is in the right nested group, Overview first.

Report the files changed and the screenshots to capture (path plus one line on the screen and highlighted control). End with a `Handoff: copy` block (format in `tools/translate/AGENTS.md`) listing the new or changed page.

## Boundaries

- One article per run. Touch sibling articles only to add a `Related` link.
- No Academy or Troubleshooting pages. Do not edit `snippets/academy-lessons.js` or run `sync-academy`.
- Code and locale strings only. Never invent behavior from marketing copy or memory.
