---
status: resolved
created: 2026-12-02T07:30:00+07:00
updated: 2026-12-30T01:58:03+07:00
summary: 'Kobalte 2.0 Slider never let a thumb change its value, nested a focusable input in the thumb, and printed reactivity diagnostics on mount; RadioGroup.Label and Tabs printed perf diagnostics; Collapsible and the other presence-mounted parts unmounted at once on close. Kobalte 2.2.0 fixes each of those. The count matches the items listed.'
count: 6
---

# Kobalte Slider, RadioGroup, Tabs, and Collapsible defects

> Found while building `src/components/core/slider`, `radio-group`, `tabs`, and `collapsible`. Closed against `node_modules/@kobalte/core@2.2.0/dist` on 2026-12-30.

## No slider thumb is ever editable, so no key or pointer moves a value

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/slider`
  summary: On 2.0.0, `SliderThumb` marked itself editable in `onSettled`, but `index()` still saw an empty collection, so a plain `Slider` ignored the arrow keys and the pointer. The wrapper's `Slider.Control` rendered a consumer in each thumb that called `state.setThumbEditable(index, true)` once settled.
  resolution: Kobalte 2.2.0 marks a thumb editable in `createEffect(() => index(), ...)` (`slider/6e8c271f.jsx:130-131`). The wrapper dropped `EditableThumb`.
  trigger: None, closed. Reopen if a later release leaves a thumb uneditable.
  upstream: https://github.com/kobaltedev/kobalte/issues/810 (filed 2026-12-02)

## The slider thumb nests a focusable input

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/slider`
  summary: On 2.0.0, `Slider.Input` sat inside `Slider.Thumb` as `<input type="range" tabindex="-1">`, and axe reported `nested-interactive`. The wrapper passed `inert` to the input.
  resolution: Kobalte 2.2.0 renders the input as `hidden aria-hidden="true" tabindex={-1}` (`slider/6e8c271f.jsx:182`). The wrapper dropped `inert`.
  trigger: None, closed. Reopen if a later release exposes the nested input again.
  upstream: https://github.com/kobaltedev/kobalte/issues/811 (filed 2026-12-02)

## The slider prints reactivity diagnostics on mount

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/slider`, `@kobalte/core@2.2.0`
  summary: On 2.0.0, a plain `Slider` printed `STRICT_READ_UNTRACKED`, `EFFECT_WRITES_OWN_SOURCE`, and `EFFECT_RELAY_TEAR` on mount. `slider.test.tsx` allowed those three codes, and `slider.stories.tsx` set `parameters.consoleErrors: 'off'`.
  resolution: `slider.test.tsx` calls `expectNoDiagnostics` with no allowance, and the stories drop `consoleErrors: 'off'`.
  trigger: None, closed. Reopen if a later release prints those codes again.
  upstream: https://github.com/kobaltedev/kobalte/issues/812 (filed 2026-12-02)

## RadioGroup.Label prints a perf diagnostic

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/radio-group`
  summary: On 2.0.0, `FormControlLabel` started its tag-name signal at `label` and corrected it to `span` in an effect, which reported `EFFECT_WRITES_OWN_SOURCE`. `radio-group.test.tsx` allowed that one code.
  resolution: Kobalte 2.2.0 `createTagName` is a memo, not an effect write. `radio-group.test.tsx` calls `expectNoDiagnostics` with no allowance.
  trigger: None, closed. Reopen if a later release writes the tag name again.
  upstream: https://github.com/kobaltedev/kobalte/issues/812 (filed 2026-12-02)

## Tabs report EFFECT_RELAY_TEAR when the selection changes

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/tabs`
  summary: On 2.0.0, selecting a tab reported `EFFECT_RELAY_TEAR` three times. `tabs.test.tsx` allowed that one code, and `tabs.stories.tsx` set `parameters.consoleErrors: 'off'`.
  resolution: `tabs.test.tsx` calls `expectNoDiagnostics` with no allowance, and the stories drop `consoleErrors: 'off'`.
  trigger: None, closed. Reopen if a later release prints the code again.
  upstream: https://github.com/kobaltedev/kobalte/issues/812 (filed 2026-12-02)

## Collapsible content unmounts at once on close, so no exit animation plays

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/collapsible`, `src/components/core/accordion`, and every Kobalte part that mounts through `createPresence`
  summary: On 2.0.0, `CollapsibleContent` mounted through `createPresence(..., { transitionDuration: 0 })` with no `animations` flag, so the content was gone within one frame of the close and a close keyframe never ran. The same call shape appeared in the accordion, popover, dialog, tooltip, toast, menus, select, and combobox. The wrappers animated the opening only.
  resolution: Kobalte 2.2.0 passes `animations: true` (`collapsible-trigger/7bf6fb5a.jsx:25-28`). The wrappers play a reverse keyframe on `[data-closed]` (`[data-opened]` / `[data-closed]` for a toast) and set `animation: none` under reduced motion (`styling.md`).
  trigger: None, closed. Reopen if a later release unmounts presence content before the close animation.
  upstream: https://github.com/kobaltedev/kobalte/issues/813 (filed 2026-12-02)
