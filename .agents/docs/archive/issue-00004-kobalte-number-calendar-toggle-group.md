---
status: resolved
created: 2026-12-02T12:06:00+07:00
updated: 2026-12-30T01:58:03+07:00
summary: 'Kobalte 2.0 NumberField never applied a later change of `rawValue` and printed STRICT_READ_UNTRACKED for a reactive `onRawValueChange`; Calendar.Header rendered a `<header>` that broke the landmark rules; ToggleGroup lost its defaults when a prop was passed as `undefined`. Kobalte 2.2.0 fixes each of those. The count matches the items listed.'
count: 4
---

# Kobalte NumberField, Calendar, and ToggleGroup defects

> Found while building `src/components/core/number-field`, `calendar`, and `toggle-group`. Closed against `node_modules/@kobalte/core@2.2.0/dist` on 2026-12-30.

## A controlled `rawValue` is read once and later changes are written back

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/number-field`
  summary: On 2.0.0, `rawValue` seeded the value only. The effect that should follow a later `rawValue` called `setValue(rawValue)` and then `context.format()` in the same callback, which formatted the old number and wrote it back. The wrapper left `rawValue` out of its props.
  resolution: Kobalte 2.2.0 formats the newly written value (`number-field/af4200fc.jsx:326-347`). The wrapper restored `rawValue` on the props type, and `number-field.test.tsx` covers `a later controlled rawValue updates the field`.
  trigger: None, closed. Reopen if a later release writes the old formatted value back.
  upstream: https://github.com/kobaltedev/kobalte/pull/804

## `onRawValueChange` passed as a reactive prop prints STRICT_READ_UNTRACKED

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/number-field`
  summary: On 2.0.0, the effect that reported the number called `mergedProps.onRawValueChange?.(rawValue)` inside its apply function, so a handler that arrived through a getter printed `STRICT_READ_UNTRACKED`.
  resolution: Kobalte 2.2.0 reads the handler inside `untrack` (`number-field/af4200fc.jsx:348-351`). `number-field.test.tsx` calls `expectNoDiagnostics` with no allowance.
  trigger: None, closed. Reopen if a later release reads the handler in the apply callback again.
  upstream: https://github.com/kobaltedev/kobalte/issues/814 (filed 2026-12-02)

## `Calendar.Header` renders a `<header>`, which is a banner landmark

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/calendar`
  summary: On 2.0.0, `CalendarHeader` was `<Polymorphic as="header">`. A `<header>` outside a section, article, or main is a `banner` landmark, so two calendars on one page failed axe. The wrapper rendered it with `as='div'`.
  resolution: Kobalte 2.2.0 `CalendarHeader` is `<Polymorphic as="div">` (`calendar/d1e02e78.jsx:667-668`). The wrapper dropped `as='div'`.
  trigger: None, closed. Reopen if a later release renders a banner landmark again.
  upstream: https://github.com/kobaltedev/kobalte/issues/815 (filed 2026-12-02)

## ToggleGroup loses its defaults when a prop is passed as `undefined`

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/toggle-group`
  summary: On 2.0.0, `ToggleGroupBase` took its defaults from `merge({ selectionMode: "single", orientation: "horizontal" }, props)`. Under Solid 2 an explicit `undefined` replaced the default, so `<ToggleGroup orientation={undefined}>` handled neither arrow axis.
  resolution: Kobalte 2.2.0 still merges those defaults, and reads `mergedProps.orientation ?? "horizontal"` and `selectionMode ?? "single"` (`toggle-group/index.jsx:56-57`), so an explicit `undefined` falls back.
  trigger: None, closed. Reopen if a later release drops the `??` fallback.
  upstream: https://github.com/kobaltedev/kobalte/issues/816 (filed 2026-12-02)
