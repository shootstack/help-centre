# Article map template

Write one map in this skill. The `ss-guides-article` skill reads it as its brief. Write it to `maps/<section>.md`.

A map holds the brief only. Reports, approvals, and screenshot to-dos go in the pull request. Exact labels and source paths come from the writer's own research, not from the map.

```markdown
# <Section UI label>: Guides article map

Group: <Section UI label>            (as shown in the app, plural)
Slug: guides/<section>/        (kebab-case of the UI label)
Sources reviewed: <date>, diamond-app <short commit>, diamond-server <short commit>

## Scope and article decisions
<Optional: what the group covers, what it leaves to other groups, and why the articles split this way>

## Articles (sidebar order)

### 1. <Title>
- File: guides/<section>/<slug>.mdx
- sidebarTitle: Overview
- Reader goal: <one sentence>
- H2 outline:
  - <H2>
  - <H2>
- Limits to mention: <number + exact message> or "none"   (counts, sizes, quotas a photographer can hit in normal use; field validation such as name length, and workspace-wide safety caps, go under Do not document)
- Writer notes: <optional: entry point, defaults, and what to leave out of this article>
- Cross-links: <root-relative paths of other articles this one names but does not document>

### 2. <Title>
(same fields)

## Do not document
- <Capability that does not exist in the UI, with the path checked>
- <Control that is rendered but not wired>

## Open questions
- <Anything the code left ambiguous; leave empty if none>
```
