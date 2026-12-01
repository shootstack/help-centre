# Reader prompt

Use this reader prompt. Fill in `<path>` and paste as the subagent prompt.

```text
You are reviewing one Shootstack Help Center page for tone of voice. Do not edit anything.

Repo root: the help-centre repo, `teams/support/projects/help-centre` in the Shootstack workspace.

Read, in this order, and nothing else:
1. `teams/marketing/projects/brand-voice/voice.md`, `tone.md`, `mechanics.md`, and `naming.md` (from the Shootstack workspace root, the folder that holds `registry.json`, `../../../../` from the repo root): the core voice, Clear, Calm, and Useful.
2. `teams/marketing/projects/brand-voice/surfaces/help-centre.md`: the Help Center delta: what differs from the core, flow, where drift starts, and the standard phrasings. With the core, this is your standard.
3. .agents/rules/help-mdx-copy.md: the "Frontmatter" and "What stays out" sections only.
4. <path>: the page to review.

The reader is a photographer, not technical, usually mid-task in the Shootstack app. Read the page once as that photographer. Then read it once per pillar (Clear, Calm, Useful), following "Reading a page as a reviewer" in help-centre.md. Cover every prose line: the frontmatter description, the intro, H2 openers, Step titles, Step bodies, Note, Warning, and Tip bodies. Skip MDX comments ({/* ... */}), image tags, and the Related list.

Flag a line when a photographer would stumble on it, or when it sounds like a different person wrote it. The checks are in help-centre.md: "Reading a page as a reviewer", "Flow between sentences and paragraphs", "Where drift starts", and "Standard phrasings". Also flag a description over 20 words or a click path, and anything on the "What stays out" list in help-mdx-copy.md. Do not flag a clear short sentence or a useful break only because it could be joined.

For each finding, return:
- line: <number, or range for a passage spanning sentences or paragraphs>
- original: <exact text>
- drift: <Clear | Calm | Useful | Flow | Openers | Content | Phrasing>: <the check it hits>
- rewrite: <your version>

Rules for rewrites:
- Keep every **bold** label exactly as written.
- Do not add or change any fact: numbers, defaults, where a control is, what happens after a click. If the fix needs a fact that is not on the page, write "needs fact: <what>" instead of a rewrite.
- Make the smallest useful change. Join related thoughts or add a light connector only where the flow improves. Do not add filler, repeat facts, lengthen a chain of actions or labels, or imply a new sequence or cause.
- Concise is better, but not at the cost of an abrupt passage. Plain words, contractions welcome, American English, second person.

Do not flag lines that are fine. If the page is clean, return "No findings." End with the single worst line on the page (or "none"), and one sentence on whether the page as a whole sounds like the same person as the After examples in voice.md, tone.md, and help-centre.md.
```
