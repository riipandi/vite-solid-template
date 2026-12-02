---
status: open
created: 2026-12-02T12:06:00+07:00
updated: 2026-12-02T12:40:24+07:00
summary: 'Kobalte 2.0 NumberField never applies a later change of `rawValue` and prints STRICT_READ_UNTRACKED for a reactive `onRawValueChange`; Calendar.Header renders a `<header>` that breaks the landmark rules; ToggleGroup loses its defaults when a prop is passed as `undefined`. The wrappers work around all three. The count matches the items listed.'
count: 4
---

# Kobalte NumberField, Calendar, and ToggleGroup defects

> Found while building `src/components/core/number-field`, `calendar`, and `toggle-group`; all evidence is in `node_modules/@kobalte/core@2.0.0/dist`. Filed upstream on 2026-12-02 as kobaltedev/kobalte #814 to #816, each confirmed on `main` (e3b5697). The stale `rawValue` write-back shows only when the formatted text differs from the number (a thousands separator or a currency), and the open PR #804 fixes it, so it was not filed; a change of a controlled `rawValue` prints six STRICT_READ_UNTRACKED on Solid 2.0.4, not four.

## A controlled `rawValue` is read once and later changes are written back

- status: open
  area: `src/components/core/number-field`
  summary: `rawValue` seeds the value only (`defaultValue ?? rawValue`, `number-field/DHoELZWQ.jsx:169`). The effect that should follow a later `rawValue` (`:259-264`) calls `setValue(rawValue)` and then `context.format()` in the same callback; `format()` reads `context.rawValue()` (`:220-224`), which still holds the old value because a write is not readable until the flush, so it formats the old number and writes it back over the new one. A probe with `rawValue={signal()}` and a `setSignal(7)` kept the input at its first value, and printed `STRICT_READ_UNTRACKED` four times. The controlled `value` (a formatted string) with `onChange` works and prints nothing. The wrapper leaves `rawValue` out of its props and documents `value`.
  plan: `plan-00002-reshaped-parity-components.md`, phase 7 (D38)
  trigger: a Kobalte release that formats the value it just wrote, or reads it in a tracking scope; then `rawValue` can go back into the props.
  upstream: https://github.com/kobaltedev/kobalte/pull/804 (open PR fixes the stale value; diagnostics filed as #814, 2026-12-02)

## `onRawValueChange` passed as a reactive prop prints STRICT_READ_UNTRACKED

- status: open
  area: `src/components/core/number-field`
  summary: The effect that reports the number calls `mergedProps.onRawValueChange?.(rawValue)` inside its apply function (`number-field/DHoELZWQ.jsx:271`), so a handler that arrives through a getter (a Storybook `args` store, or any prop that is read reactively) prints `STRICT_READ_UNTRACKED` once per change. A plain function does not. A wrapper cannot fix it, since any read of the prop inside that callback is the read the diagnostic reports; the tests pass plain functions and the stories do not pass a spy.
  plan: `plan-00002-reshaped-parity-components.md`, phase 7 (D38)
  trigger: a Kobalte release that reads the handler in the effect's compute function.
  upstream: https://github.com/kobaltedev/kobalte/issues/814 (filed 2026-12-02)

## `Calendar.Header` renders a `<header>`, which is a banner landmark

- status: open
  area: `src/components/core/calendar`
  summary: `CalendarHeader` is `<Polymorphic as="header">` (`calendar/UpGbVxD8.jsx:664`). A `<header>` outside a section, article, or main is a `banner` landmark, so two calendars on one page, or one next to the page's own header, fail axe's `landmark-no-duplicate-banner` and `landmark-unique` (the Locales story, with three calendars, failed both). The wrapper renders it with `as='div'`.
  plan: `plan-00002-reshaped-parity-components.md`, phase 7 (D40)
  trigger: a Kobalte release that renders a `div`, or a `header` with a role; then the `as` goes.
  upstream: https://github.com/kobaltedev/kobalte/issues/815 (filed 2026-12-02)

## ToggleGroup loses its defaults when a prop is passed as `undefined`

- status: open
  area: `src/components/core/toggle-group`
  summary: `ToggleGroupBase` takes its defaults from `merge({ id, selectionMode: "single", orientation: "horizontal" }, props)` (`toggle-group/DQk65IjC.jsx:49-53`). Under Solid 2 an explicit `undefined` in a later source replaces the default, so `<ToggleGroup orientation={undefined}>` has no orientation and the keyboard delegate handles neither the left and right arrows nor the up and down arrows: focus stayed on the pressed item (a test caught it). The wrapper does not pass a prop it was not given, so the failure shows only when a caller forwards an `undefined`. The same shape (`merge` with defaults) appears across Kobalte, so any part may lose a default this way.
  plan: `plan-00002-reshaped-parity-components.md`, phase 7 (D39)
  trigger: a Kobalte release that applies its defaults with `??` or skips `undefined` sources.
  upstream: https://github.com/kobaltedev/kobalte/issues/816 (filed 2026-12-02)
