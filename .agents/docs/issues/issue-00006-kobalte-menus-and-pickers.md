---
status: open
created: 2026-12-02T14:10:00+07:00
updated: 2026-12-02T15:16:35+07:00
summary: 'Kobalte 2.0 menus focus their content after a keyboard open, so the highlighted first row ignores Enter, Space, and ArrowRight; a modal menu leaves its trigger tabbable under aria-hidden; the Menu root prints STRICT_READ_UNTRACKED for a reactive `placement`; menu sub-triggers and Select.Label print EFFECT_WRITES_OWN_SOURCE; the Combobox count announcement returns text for one option only. The wrappers work around the first three and the fifth, and the tests and stories account for the rest. The count matches the items listed.'
count: 5
---

# Kobalte DropdownMenu, ContextMenu, Select, and Combobox defects

> Found while building `src/components/core/dropdown-menu`, `context-menu`, `select`, and `combobox`; all evidence is in `node_modules/@kobalte/core@2.0.0/dist`, and each probe used `@kobalte/core` alone, with no wrapper. Filed upstream on 2026-12-02 as kobaltedev/kobalte #821 to #825 and a comment on #812, each confirmed on `main` (e3b5697). Corrections from that check: the menu EFFECT_WRITES_OWN_SOURCE is not sub-trigger specific (any opened menu with one item reports it, effect not pinned to a line); the keyboard-open failure reproduced 6 of 6 runs; the reason the trigger stays tabbable under `aria-hidden` is unverified, and a modal Popover gives no such violation.

## A keyboard open leaves the highlighted first row unfocused

- status: open
  area: `src/components/core/dropdown-menu`, `context-menu`
  summary: `MenuContentBase` runs `createFocusTrap` with `onInitialFocus` pointing at `onOpenAutoFocus` (`menu-sub-trigger/DwkP3TZE.jsx:524-531`), whose default focuses the content element. The list state then marks the first row highlighted (`data-highlighted`), but the row never takes DOM focus, so Enter, Space, and ArrowRight on a first-row sub-trigger do nothing until an arrow key moves the highlight (a probe: Tab to the trigger, ArrowDown, wait 200 ms, Enter: the first row's `onSelect` does not fire and `document.activeElement` is the `role="menu"` element; five of six runs, the sixth focused the row). `MenuSubContent` avoids it by calling `e.preventDefault()` in its own `onOpenAutoFocus` (`:826`), and a root content that does the same focuses the first row every time. The wrapper's `Content` does that and still calls a caller's `onOpenAutoFocus` first.
  plan: `plan-00002-reshaped-parity-components.md`, phase 9 (D51)
  trigger: a Kobalte release whose root content does not take focus ahead of the list's own auto focus; then `skipContentFocus` in `dropdown-menu.tsx` goes.
  upstream: https://github.com/kobaltedev/kobalte/issues/822 (filed 2026-12-02)

## A modal menu leaves its trigger tabbable under `aria-hidden`

- status: open
  area: `src/components/core/dropdown-menu`
  summary: A modal menu (Kobalte's default) hides everything outside it with `aria-hidden` and traps focus, but the trigger, inside the hidden subtree, keeps its place in the tab order. axe reports `aria-hidden-focus` ("ARIA hidden element must not be focusable or contain focusable elements") for every open dropdown menu story. A dialog or popover escapes the rule only because axe's `focusable-modal-open` check finds an `aria-modal` dialog; a `role="menu"` has none. The wrapper tracks the open state and gives the trigger `tabindex="-1"` while the menu is open; closing returns focus to it by script, which a non-tabbable element accepts.
  plan: `plan-00002-reshaped-parity-components.md`, phase 9 (D52)
  trigger: a Kobalte release that makes the trigger non-tabbable, or marks the hidden page `inert`, while a modal menu is open; then `MenuOpenContext` goes.
  upstream: https://github.com/kobaltedev/kobalte/issues/823 (filed 2026-12-02)

## The Menu root reads `placement` in its body

- status: open
  area: `src/components/core/dropdown-menu`
  summary: `Menu` starts `createSignal(others.placement)` in the component body (`menu-sub-trigger/DwkP3TZE.jsx:124`), so a `placement` that arrives through a reactive prop (a Storybook `args` store, or any signal) prints `STRICT_READ_UNTRACKED` ("Reactive value "position" read directly in `<Menu>`"), and the copy it keeps for the pointer grace area never follows a later change. A literal does not. The same family as the Tooltip item of `issue-00005`. The dropdown menu Playground remounts the menu when its position control changes (`<Show keyed>`).
  plan: `plan-00002-reshaped-parity-components.md`, phase 9 (D50)
  trigger: a Kobalte release that reads `placement` in a tracking scope; then the keyed `Show` in the Playground goes.
  upstream: https://github.com/kobaltedev/kobalte/issues/821 (filed 2026-12-02; shared with Tooltip and HoverCard)

## Menu sub-triggers and `Select.Label` print EFFECT_WRITES_OWN_SOURCE

- status: open
  area: `src/components/core/dropdown-menu`, `context-menu`, `select`
  summary: Opening a menu that has a `Sub` reports `EFFECT_WRITES_OWN_SOURCE` ("relay writes in a cycle", three flushes to settle, `polymorphic/index.jsx:10`) once: the sub-trigger registers itself in the parent's item collection from an effect, which writes the signal the effect's own list reads (`Array(7)` to `Array(8)` in the probe). `Select.Label` reports the same code for the reason `RadioGroup.Label` does (`issue-00003`: `FormControlLabel` starts its tag name at `label` and corrects it to `span`). Both are info-level perf codes, so no story fails. The menu, context menu, and select tests allow that one code.
  plan: `plan-00002-reshaped-parity-components.md`, phase 9 (D50, D54)
  trigger: a Kobalte release that registers the sub-trigger and derives the tag name without a write; then the allowances in the tests go.
  upstream: https://github.com/kobaltedev/kobalte/issues/824 (menu items) and https://github.com/kobaltedev/kobalte/issues/812#issuecomment-7339227580 (`Select.Label`, same cause as RadioGroup.Label), filed 2026-12-02

## The Combobox count announcement returns text for one option only

- status: open
  area: `src/components/core/combobox`
  summary: The default translations define `countAnnouncement` as `switch (optionCount) { case 1: return "one option available"; default: \`${optionCount}\`; }` (`combobox-base/Dyv059Z5.jsx:270-274`): the `default`branch is an expression statement with no`return`, so two or more options (and none) announce an empty string, and the live region says nothing when a query narrows the list. The type is the literal `"one option available" | undefined`, which shows the function was never meant to be one-armed. The wrapper passes complete English `translations`(a caller's own still win) and casts them to Kobalte's type.
  plan:`plan-00002-reshaped-parity-components.md`, phase 9 (D53)
  trigger: a Kobalte release that returns `"N options available"`; then the `translations`constant in`combobox.tsx` goes.
  upstream: https://github.com/kobaltedev/kobalte/issues/825 (filed 2026-12-02)
