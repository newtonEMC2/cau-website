---
name: data-prompt
description: Write a copy-paste prompt for an external AI that looks up or generates data (usually JSON) to import through the admin panel. Use when asked to create or update a prompt under docs/prompts/.
---

Prompts live in `docs/prompts/NNN-<topic>.md`, numbered in sequence (`001-season-calendar.md` is the reference example). Read it before writing a new one.

## Structure

1. `# <Topic> prompt` — then a short note for the human: copy everything below the line, which placeholders to replace, and where to paste the result in the admin panel.
2. `---` — everything below is the prompt itself.
3. `## Task` — one or two sentences: what data, for what scope.
4. `## Where to look` — numbered sources, most official first, plus known pitfalls (JS-rendered pages, timezone toggles) and what to do when data can't be read.
5. `## Output` — what one object is, the ordering, and a table of `Key | Required | Rule` with every allowed key.
6. `## Output formatting — STRICT` — one line: a single `json` code block, plain-text values, no links.
7. Sections for tricky fields (formats, instants, slugs) with a concrete worked example each.
8. `## What to leave out` — when to omit a field. Never guess a value.
9. `## Before you answer, check` — a checklist that mirrors the importer's validation.
10. `## Example of the shape` — a minimal realistic example covering both a complete and a partial row.

## Rules

- Mark every value the human must fill in as an `<UPPER_SNAKE_CASE>` placeholder named after what it holds (e.g. `<YEAR>`, `<ROUND>`, `<GP_SLUG>`). List each one in the human note and reuse the same name everywhere it appears.

- Derive keys, types and limits from the real schema/validator the import uses (grep the backend for it). The prompt must match what the importer accepts, not what seems reasonable.
- Say explicitly how to handle failure (unreadable source ≠ empty data) so a bad answer can't pass as a valid one.
- Be direct and imperative. Bold only the rules that cause rejections.
- Keep it self-contained: the receiving AI has no access to this repo.
