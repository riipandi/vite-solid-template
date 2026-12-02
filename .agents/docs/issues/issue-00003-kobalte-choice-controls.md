---
status: open
created: 2026-12-02T07:30:00+07:00
updated: 2026-12-02T14:30:00+07:00
summary: 'Kobalte 2.0 Slider never lets a thumb change its value, nests a focusable input in the thumb, and prints reactivity diagnostics on mount; RadioGroup.Label and Tabs print perf diagnostics; the Collapsible, Popover, Dialog, Tooltip, Toast, menus, Select, and Combobox unmount their content at once on close. The wrappers work around the first two and the tests and stories allow the codes. The count matches the items listed.'
count: 6
---

# Kobalte Slider, RadioGroup, Tabs, and Collapsible defects

> Found while building `src/components/core/slider`, `radio-group`, `tabs`, and `collapsible`; all evidence is in `node_modules/@kobalte/core@2.0.0/dist`. Filed upstream on 2026-12-02 as kobaltedev/kobalte #810 to #813, each confirmed on `main` (e3b5697); on `main` the Slider reads sit at `packages/core/src/slider/slider-root.tsx:207-208`.

## No slider thumb is ever editable, so no key or pointer moves a value

- status: open
  area: `src/components/core/slider`
  summary: `SliderThumb` marks itself editable in `onSettled(() => context.state.setThumbEditable(index(), …))` (`slider/DpJIGjpN.jsx:112-114`), but `index()` is `context.thumbs().findIndex(...)` (`:59`), and the thumb registers with the collection in an effect (`createDomCollectionItem`, `:52`; `create-dom-collection/CeDfWyVd.jsx`, `registerItem` writes a signal), so the read inside `onSettled` still sees an empty list and returns -1. `updateValue` and `updateDragging` return early for a thumb that is not editable (`:204`, `:211`), so a plain `Slider` on Solid 2.0 ignores the arrow keys and the pointer. The wrapper's `Slider.Control` renders a `useSliderContext()` consumer in each thumb that calls `state.setThumbEditable(index, true)` once settled.
  plan: `plan-00002-reshaped-parity-components.md`, phase 5 (D26)
  trigger: a Kobalte release that reads the index in a tracking scope or registers the thumb before `onSettled`; then `EditableThumb` in `slider.tsx` goes.
  upstream: https://github.com/kobaltedev/kobalte/issues/810 (filed 2026-12-02)

## The slider thumb nests a focusable input

- status: open
  area: `src/components/core/slider`
  summary: `Slider.Input` must sit inside `Slider.Thumb`, a `role="slider"` span with `tabindex="0"`, and renders `<input type="range" tabindex="-1">` (`slider/DpJIGjpN.jsx:116`, `:153`). axe reports `nested-interactive` for every thumb. The wrapper passes `inert` to the input, which takes it out of the focusable set and leaves it in the form data.
  plan: `plan-00002-reshaped-parity-components.md`, phase 5 (D26)
  trigger: a Kobalte release that keeps the input out of the thumb or marks it hidden from assistive technology; then `inert` goes.
  upstream: https://github.com/kobaltedev/kobalte/issues/811 (filed 2026-12-02)

## The slider prints reactivity diagnostics on mount

- status: open
  area: `src/components/core/slider`, `@kobalte/core@2.0.0`
  summary: A plain `Slider` with static props prints three `STRICT_READ_UNTRACKED` ("Reactive value read directly in `<KSlider>`"), `EFFECT_WRITES_OWN_SOURCE`, and `EFFECT_RELAY_TEAR` the moment it mounts (`createSliderState` reads `onChange` and `onChangeEnd` from the merged props in the component body, `slider/DpJIGjpN.jsx:305-320`; the thumb's input effect writes its own source, `:150`). The wrapper adds nothing: the same codes appear with `@kobalte/core/slider` alone. `slider.test.tsx` allows those three codes only, and `slider.stories.tsx` sets `parameters.consoleErrors: 'off'` at the meta level.
  plan: `plan-00002-reshaped-parity-components.md`, phase 5 (D26)
  trigger: a Kobalte release that moves the reads into a tracking scope; same family as `issue-00001`.
  upstream: https://github.com/kobaltedev/kobalte/issues/812 (filed 2026-12-02)

## RadioGroup.Label prints a perf diagnostic

- status: open
  area: `src/components/core/radio-group`
  summary: `RadioGroup.Label` renders a `span`, but `FormControlLabel` starts its tag-name signal at `label` and corrects it to `span` in an effect (`polymorphic/index.jsx:10`, owner `<FormControlLabel>`), which reports `EFFECT_WRITES_OWN_SOURCE` ("label" to "span", three flushes to settle) once per group. `radio-group.test.tsx` allows that one code; no story fails, since it is an info-level code.
  plan: `plan-00002-reshaped-parity-components.md`, phase 5 (D29)
  trigger: a Kobalte release that derives the tag name without a write; then the allowance in the test goes.
  upstream: https://github.com/kobaltedev/kobalte/issues/812 (filed 2026-12-02)

## Tabs report EFFECT_RELAY_TEAR when the selection changes

- status: open
  area: `src/components/core/tabs`
  summary: Selecting a tab (a click or an arrow key) reports `EFFECT_RELAY_TEAR` three times: a memo in `KTabs.Trigger` and an effect in `KTabs.List` relay the selection through a signal one flush late (`tabs/Dn2G3nR3.jsx`, selection state and trigger). A plain `@kobalte/core/tabs` with no wrapper reports the same three codes on `ArrowRight`. `tabs.test.tsx` allows that one code, and `tabs.stories.tsx` sets `parameters.consoleErrors: 'off'` at the meta level.
  plan: `plan-00002-reshaped-parity-components.md`, phase 6 (D32)
  trigger: a Kobalte release that derives the selected tab without a relay; then the allowance goes.
  upstream: https://github.com/kobaltedev/kobalte/issues/812 (filed 2026-12-02)

## Collapsible content unmounts at once on close, so no exit animation plays

- status: open
  area: `src/components/core/collapsible`, `src/components/core/accordion`, and every Kobalte part that mounts through `createPresence`
  summary: `CollapsibleContent` mounts through `createPresence(() => context.shouldMount() || void 0, { transitionDuration: 0 })` (`collapsible/DEHVPALT.jsx:23`), and its comment says the presence turns false "on animation end (so when close finishes)". `@solid-primitives/presence` waits for animations only when `options.animations` is set and otherwise waits `exitDuration` (here 0, `presence/dist/index.js`, `createPresenceBase`), so the content is gone within one frame of the close and a close keyframe never runs (a probe sampled the content height: 36px, then unmounted 39ms later). The open animation works. The same call shape appears in the accordion item and, confirmed in phase 8, in the popover (`popover/DNth4B1F.js:223`), the dialog's overlay and content (`dialog/DLFAJcy-.js:227-228`), the tooltip (`tooltip/DGjwfedO.js:141`), and each toast (`toast/QvDfQEx2.js:296`), so none of them can play an exit animation. Phase 9 confirmed the menus (`menu-sub-trigger/DwkP3TZE.jsx:136`, shared by the dropdown and context menus and their sub-menus), the select (`select/FaLJFvQd.jsx:228`), and the combobox (`combobox-base/Dyv059Z5.jsx:425`) use the same call, so their lists open with an animation and close at once. The Drawer is the exception: it passes the Dialog its own transition-aware `open` and keeps the panel mounted through a `closing` state, so its close transition runs. The wrappers animate the opening only and stop it under reduced motion, and do not fake a close.
  plan: `plan-00002-reshaped-parity-components.md`, phase 6 (D31) and phase 8 (D45)
  trigger: a Kobalte release that passes `animations: true` (or an exit duration) to `createPresence`; then a close keyframe goes back into `collapsible.css.ts`.
  upstream: https://github.com/kobaltedev/kobalte/issues/813 (filed 2026-12-02)
