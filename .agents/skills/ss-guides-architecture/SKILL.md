---
name: ss-guides-architecture
description: Decides which photographer Guides articles a feature needs, researched from diamond-app and diamond-server, and writes a per-feature article map. Use when planning a Guides section, auditing it against the current UI, or deciding which articles a feature needs.
disable-model-invocation: true
---

# Guides architecture

Produce the article map for one Guides sidebar group. Output is a plan file, not articles. Writing articles is the `ss-guides-article` skill.

Reference model: Hyperline docs. One collapsible sidebar group per feature, 3-6 articles, first article `sidebarTitle: Overview`, follow-ups are one job each with a verb title.

## Inputs

- Feature name: the label a photographer sees (`Projects`, `Media folders`, `Galleries`). If the user gives a code name (`photo-folder`), resolve the UI label from `diamond-app/public/locales/en` first.
- Optional: an existing map to refresh, in `maps/<section>.md`.

## 1. Map the feature to code surfaces

Find `diamond-app` and `diamond-server` by id in the workspace `registry.json` (normally `teams/engineering/projects/`).

| Surface | Path | What it tells you |
|---|---|---|
| Actions and dialogs | `diamond-app/src/components/<domain>*/` | Every user action, its trigger, its dialog |
| Hooks, schemas, limits | `diamond-app/src/core/<domain>*/`, `diamond-app/src/constants/rules.js` | Caps, validation, status enums |
| Where it lives | `diamond-app/src/pages/**`, `diamond-app/src/layouts/app/` | Page names, tabs, sidebar entries, shortcuts |
| UI strings | `diamond-app/public/locales/en/` (`features/`, `pages/`, `layouts/`, `schemas/`) | Button labels, dialog copy, empty states |
| Server fields and caps | `diamond-server/src/helpers/<domain>-helpers.js`, `diamond-server/src/models/<domain>-model.js` | Filter fields, default sort, hard limits |

Include related domains that surface inside the feature (`favorite-project` for Projects, `photo` for Media folders).

## 2. Research

Run three read-only passes in parallel, one fresh subagent each (a cheaper model is enough; without a subagent tool, run them yourself in turn). Every claim needs a file path; discard claims without one.

- **A. Actions and labels:** every action on the object, where it is triggered, and whether it opens a dialog; each dialog's title, fields, and buttons; the empty state.
- **B. Limits and server rules:** every limit with its number and message, enums a photographer sees, seeded filter fields, the default sort, and whether a limit depends on the plan.
- **C. Pages and entry points:** where the feature lives (page, overlay, sidebar, URL), toolbar controls (search, sort, filter, **New**), tabs inside one object, and related domains owned elsewhere.

Each pass also lists controls that are rendered but not wired.

## 3. Decide the articles

- **Overview is always first.** What the object is and where it lives, create, open, rename, delete, and a one-line list of sub-surfaces owned by other sections (name them, link them, do not document them).
- **Separate article** when a capability has its own UI surface (page, overlay, toolbar, multi-step dialog), is a workflow of 3 or more steps, or has its own settings or limits.
- **Fold into an existing article** when it is a single click with no dialog. Status alone is one line; status plus filter plus sort is one "Status" article.
- **Cross-link, do not duplicate** anything another domain owns (tasks inside a project belong to Tasks).
- **3-6 articles per group.** Above 6, propose one nested subgroup.
- **Never propose an article for something not in the UI.** Put every "we thought it existed" finding under "Do not document".
- Name articles by the job: `Upload photos`, `Sort photos`, `Favorites`. `sidebarTitle` is one or two words.

## 4. Write the map

Write `maps/<section>.md` from [article-map-template.md](article-map-template.md). Maps live under `.agents/`, which Mintlify ignores, so nothing here is published. Slug the section the way the UI labels it, kebab-case (`media-folders`, not `photo-folders`).

## 5. Present for approval

Show the group name, the ordered article list with each reader goal, and the "Do not document" list. Ask before handing off. Once approved, write each article with `ss-guides-article`, in sidebar order.

## Boundaries

- No article writing here. No edits to `guides/` or `config/navigation/`.
- No Academy or Troubleshooting planning; those tabs have their own shapes.
- No product behavior from marketing copy. Code and locale strings are the only sources.
