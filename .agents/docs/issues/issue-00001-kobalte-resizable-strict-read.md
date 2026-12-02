---
status: open
created: 2026-12-02T06:44:00+07:00
updated: 2026-12-02T07:02:15+07:00
summary: 'Kobalte 2.0 Resizable prints STRICT_READ_UNTRACKED from its own source while a handle moves; the Resizable test and stories opt out of that one code. The count matches the items listed.'
count: 1
---

# Kobalte Resizable reports a reactivity diagnostic from library code

## Resizable reads a merged prop inside an effect callback

- status: open
  area: `src/components/core/resizable`, `@kobalte/core@2.0.0`
  summary: Moving a handle (keyboard or drag) captures dozens of `[STRICT_READ_UNTRACKED] Reactive value "merge" read directly in an effect callback`. The reads are in `node_modules/@kobalte/core/dist/resizable/index.jsx`: `ResizableHandle` reads `p.altKey`, `p.startIntersection`, and `p.endIntersection` in the registration effect's apply, and `p.onHandleDrag`/`p.onHandleDragEnd` in the callbacks it hands out; the panel does the same with its `p.on*` props. The wrapper in `resizable.tsx` passes plain props and adds no read of its own.
  plan: `plan-00002-reshaped-parity-components.md`, phase 3
  trigger: a Kobalte release that moves the reads into a tracking scope, or the owner asking for a patch. Until then `resizable.test.tsx` allows `STRICT_READ_UNTRACKED` only, and the stories set `parameters.consoleErrors: 'off'`, so any other code still fails.
  upstream: https://github.com/kobaltedev/kobalte/issues/807 (filed 2026-12-02)
  note: found 2026-12-02 while writing the Resizable test with `expectNoDiagnostics`; the first interaction produced 42 records, all `STRICT_READ_UNTRACKED` with `nodeName: "merge"`.
