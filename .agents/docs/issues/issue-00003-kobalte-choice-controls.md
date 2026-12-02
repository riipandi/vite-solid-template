---
status: open
created: 2026-12-02T07:30:00+07:00
updated: 2026-12-02T07:30:00+07:00
summary: 'Kobalte 2.0 Slider never lets a thumb change its value, nests a focusable input in the thumb, and prints reactivity diagnostics on mount; RadioGroup.Label prints a perf diagnostic. The wrappers work around the first two and the tests and stories allow the codes. The count matches the items listed.'
count: 4
---

# Kobalte Slider and RadioGroup defects

> Found while building `src/components/core/slider` and `radio-group`; all evidence is in `node_modules/@kobalte/core@2.0.0/dist`. Not filed upstream: the owner decides.

## No slider thumb is ever editable, so no key or pointer moves a value

- status: open
  area: `src/components/core/slider`
  summary: `SliderThumb` marks itself editable in `onSettled(() => context.state.setThumbEditable(index(), …))` (`slider/DpJIGjpN.jsx:112-114`), but `index()` is `context.thumbs().findIndex(...)` (`:59`), and the thumb registers with the collection in an effect (`createDomCollectionItem`, `:52`; `create-dom-collection/CeDfWyVd.jsx`, `registerItem` writes a signal), so the read inside `onSettled` still sees an empty list and returns -1. `updateValue` and `updateDragging` return early for a thumb that is not editable (`:204`, `:211`), so a plain `Slider` on Solid 2.0 ignores the arrow keys and the pointer. The wrapper's `Slider.Control` renders a `useSliderContext()` consumer in each thumb that calls `state.setThumbEditable(index, true)` once settled.
  plan: `plan-00002-reshaped-parity-components.md`, phase 5 (D26)
  trigger: a Kobalte release that reads the index in a tracking scope or registers the thumb before `onSettled`; then `EditableThumb` in `slider.tsx` goes.

## The slider thumb nests a focusable input

- status: open
  area: `src/components/core/slider`
  summary: `Slider.Input` must sit inside `Slider.Thumb`, a `role="slider"` span with `tabindex="0"`, and renders `<input type="range" tabindex="-1">` (`slider/DpJIGjpN.jsx:116`, `:153`). axe reports `nested-interactive` for every thumb. The wrapper passes `inert` to the input, which takes it out of the focusable set and leaves it in the form data.
  plan: `plan-00002-reshaped-parity-components.md`, phase 5 (D26)
  trigger: a Kobalte release that keeps the input out of the thumb or marks it hidden from assistive technology; then `inert` goes.

## The slider prints reactivity diagnostics on mount

- status: open
  area: `src/components/core/slider`, `@kobalte/core@2.0.0`
  summary: A plain `Slider` with static props prints three `STRICT_READ_UNTRACKED` ("Reactive value read directly in `<KSlider>`"), `EFFECT_WRITES_OWN_SOURCE`, and `EFFECT_RELAY_TEAR` the moment it mounts (`createSliderState` reads `onChange` and `onChangeEnd` from the merged props in the component body, `slider/DpJIGjpN.jsx:305-320`; the thumb's input effect writes its own source, `:150`). The wrapper adds nothing: the same codes appear with `@kobalte/core/slider` alone. `slider.test.tsx` allows those three codes only, and `slider.stories.tsx` sets `parameters.consoleErrors: 'off'` at the meta level.
  plan: `plan-00002-reshaped-parity-components.md`, phase 5 (D26)
  trigger: a Kobalte release that moves the reads into a tracking scope; same family as `issue-00001`.

## RadioGroup.Label prints a perf diagnostic

- status: open
  area: `src/components/core/radio-group`
  summary: `RadioGroup.Label` renders a `span`, but `FormControlLabel` starts its tag-name signal at `label` and corrects it to `span` in an effect (`polymorphic/index.jsx:10`, owner `<FormControlLabel>`), which reports `EFFECT_WRITES_OWN_SOURCE` ("label" to "span", three flushes to settle) once per group. `radio-group.test.tsx` allows that one code; no story fails, since it is an info-level code.
  plan: `plan-00002-reshaped-parity-components.md`, phase 5 (D29)
  trigger: a Kobalte release that derives the tag name without a write; then the allowance in the test goes.
