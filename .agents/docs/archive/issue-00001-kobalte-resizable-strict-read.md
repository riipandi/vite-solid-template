---
status: resolved
created: 2026-12-02T06:44:00+07:00
updated: 2026-12-30T01:58:03+07:00
summary: 'Kobalte 2.0 Resizable printed STRICT_READ_UNTRACKED from its own source while a handle moved. Kobalte 2.2.0 untracks those reads; the test and stories no longer opt out. The count matches the items listed.'
count: 1
---

# Kobalte Resizable reports a reactivity diagnostic from library code

## Resizable reads a merged prop inside an effect callback

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/resizable`, `@kobalte/core@2.2.0`
  summary: Moving a handle (keyboard or drag) captured dozens of `[STRICT_READ_UNTRACKED] Reactive value "merge" read directly in an effect callback`. The reads were in `node_modules/@kobalte/core/dist/resizable/index.jsx` on 2.0.0: `ResizableHandle` read `p.altKey`, `p.startIntersection`, and `p.endIntersection` in the registration effect's apply, and `p.onHandleDrag`/`p.onHandleDragEnd` in the callbacks it handed out; the panel did the same with its `p.on*` props. The wrapper in `resizable.tsx` passed plain props and added no read of its own.
  resolution: Kobalte 2.2.0 untracks those reads (`resizable/index.jsx:502-503`, `:657-660`, `:854-857`, `:1014`). `resizable.test.tsx` calls `expectNoDiagnostics` with no allowance, and the stories drop `parameters.consoleErrors: 'off'`.
  trigger: None, closed. Reopen if a later Kobalte release prints the code again.
  upstream: https://github.com/kobaltedev/kobalte/issues/807 (filed 2026-12-02)
  note: found 2026-12-02 while writing the Resizable test with `expectNoDiagnostics`; the first interaction produced 42 records, all `STRICT_READ_UNTRACKED` with `nodeName: "merge"`. Closed 2026-12-30 after the 2.2.0 dist and the unit test.
