---
name: testing
description: How tests are written in this repo — Vitest suites that read as behaviour specs from the user's point of view, with `when …` situations and plain-language outcomes. Use when writing, extending, or reviewing any test file (*.test.ts / *.test.tsx).
---

# Testing conventions

Tests are a readable spec of what the user experiences. Someone who has never seen the
code should understand the feature by reading the `describe`/`it` names alone.

Only write tests when asked to (see CLAUDE.md).

## Shape

```ts
import { describe, it } from "vitest";

describe("Corrections: depending on the user's API key", () => {
  describe("when the user types with no API key saved", () => {
    it("sends nothing to be analysed", () => {
      /* … */
    });
    it("shows no indicator, at that moment or later", () => {
      /* … */
    });
    it("leaves the field exactly as the user typed it", () => {
      /* … */
    });
  });

  describe("when the saved key is no longer accepted", () => {
    it("stops offering corrections", () => {
      /* … */
    });
    it("reports that the saved key is not being accepted", () => {
      /* … */
    });
    it("invites the user to replace it", () => {
      /* … */
    });
  });
});
```

## Rules

**1. Outer `describe` = feature + the condition it depends on.**
`"<Feature>: depending on <what varies>"`. One file covers one feature.

**2. Inner `describe` = one situation, phrased `when …`, from the user's side.**

- ✅ `when the user types with no API key saved`
- ❌ `when apiKey is null`, `handleChange()`

**3. `it` = one observable outcome, in plain present tense.**

- No "should", no function/class/prop names, no implementation detail.
- ✅ `leaves the field exactly as the user typed it`
- ❌ `should not call setValue`, `returns early from useCorrections`
- Cover what _doesn't_ happen too (nothing sent, nothing shown) — absence is behaviour.

**4. Assert on what the user sees or what leaves the app.**
Rendered text, field values, indicators, outgoing requests. Mock only at boundaries
(network, storage, AI provider) — never the unit under test or its internals.

## Mechanics

- Runner: Vitest, `jsdom` environment (`apps/site/vitest.config.mts`). Run with `npm test` in the app.
- Test files sit next to the code they cover: `foo.ts` → `foo.test.ts`.
- Import `describe`/`it`/`expect` explicitly from `vitest` (no globals).
