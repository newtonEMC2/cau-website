---
name: wip-marker
description: Mark an unfinished piece of JSX as work-in-progress, panel-spa's convention for code that isn't ready to render yet. Use when a component, call, or section is unfinished but shouldn't be deleted.
---

When a piece of JSX (a component call, a link, a section) isn't ready to ship, don't leave it rendering broken or half-built, and don't delete it. Comment it out at the call site instead:

```tsx
{/* @WIP <what's unfinished and why>. Restore this and the <X> import(s)
    once it is. */}
{/* <TheUnfinishedThing prop={value} /> */}
```

Rules:
- The comment goes directly above the commented-out JSX, starts with `@WIP`, states what's missing, and says what to restore.
- Remove any import that becomes unused as a result — never rename it to `_foo` to silence the linter. If a prop/variable becomes unused too, drop it from the signature rather than prefixing it.
- If the whole component (not just a call site) is unfinished and lives in its own file, put the `@WIP` note in a doc comment above its definition instead, e.g.:
  ```tsx
  /**
   * @WIP Work in progress — not rendered by `ThingPage` yet; the call site
   * there is commented out until this is finished.
   */
  export function Thing() { ... }
  ```
- Verify with `npx tsc -b --noEmit` and `npx eslint <changed files>` after removing the imports — both must be clean.

Existing examples: `MePage.tsx`, `RoundPage.tsx`, `RoundLeaderboard.tsx`, `Distribution.tsx`, `LockedScreen.tsx`.
