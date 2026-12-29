---
status: open
created: 2026-12-02T14:10:00+07:00
updated: 2026-12-30T01:58:03+07:00
summary: 'Kobalte 2.2.0 focuses the first menu row after a keyboard open, takes a modal menu trigger out of the tab order, and announces the Combobox option count. The Menu root still seeds `placement` once through `untrack`, so a later change is not followed. The count matches the items listed.'
count: 5
---

# Kobalte DropdownMenu, ContextMenu, Select, and Combobox defects

> Found while building `src/components/core/dropdown-menu`, `context-menu`, `select`, and `combobox`. Evidence for the open item is in `node_modules/@kobalte/core@2.2.0/dist`.

## A keyboard open leaves the highlighted first row unfocused

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/dropdown-menu`, `context-menu`
  summary: On 2.0.0, `MenuContentBase` focused the content element after a keyboard open, so the highlighted first row never took DOM focus and Enter, Space, and ArrowRight did nothing until an arrow key moved the highlight. The wrapper's `Content` skipped Kobalte's own focus.
  resolution: Kobalte 2.2.0 `onInitialFocus` calls `event.preventDefault()` when the content already contains `document.activeElement` (`menu-sub-trigger/dabcb8f4.jsx:568-571`). The wrapper dropped `skipContentFocus`. The keyboard-path story still expects the first row to take focus.
  trigger: None, closed. Reopen if a later release leaves the first row unfocused after a keyboard open.
  upstream: https://github.com/kobaltedev/kobalte/issues/822 (filed 2026-12-02)

## A modal menu leaves its trigger tabbable under `aria-hidden`

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/dropdown-menu`
  summary: On 2.0.0, a modal menu hid the page with `aria-hidden` and left the trigger in the tab order, so axe reported `aria-hidden-focus`. The wrapper tracked the open state and gave the trigger `tabindex="-1"` while the menu was open.
  resolution: Kobalte 2.2.0 menu trigger sets `tabindex={... context.isOpen() && rootContext.isModal() ? -1 : void 0}` (`menu-sub-trigger/dabcb8f4.jsx:539`). The wrapper dropped `MenuOpenContext` and the trigger `tabIndex` override.
  trigger: None, closed. Reopen if a later release leaves the trigger tabbable under `aria-hidden`.
  upstream: https://github.com/kobaltedev/kobalte/issues/823 (filed 2026-12-02)

## The Menu root reads `placement` in its body

- status: open
  area: `src/components/core/dropdown-menu`
  summary: `Menu` starts `createSignal(untrack(() => others.placement))` (`menu-sub-trigger/dabcb8f4.jsx:126`). The `untrack` silences `STRICT_READ_UNTRACKED`, but the copy it keeps for the pointer grace area never follows a later `placement` change. The dropdown menu Playground remounts the menu when its position control changes (`<Show keyed>`).
  plan: `plan-00002-reshaped-parity-components.md`, phase 9 (D50)
  trigger: a Kobalte release that reads `placement` in a tracking scope and updates the signal; then the keyed `Show` in the Playground goes.
  upstream: https://github.com/kobaltedev/kobalte/issues/821 (filed 2026-12-02; shared with Tooltip and HoverCard)

## Menu sub-triggers and `Select.Label` print EFFECT_WRITES_OWN_SOURCE

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/dropdown-menu`, `context-menu`, `select`
  summary: On 2.0.0, opening a menu that had a `Sub` reported `EFFECT_WRITES_OWN_SOURCE`, and `Select.Label` reported the same code for the tag-name write that `RadioGroup.Label` did. The menu, context menu, and select tests allowed that one code.
  resolution: `dropdown-menu.test.tsx`, `context-menu.test.tsx`, and `select.test.tsx` call `expectNoDiagnostics` with no allowance.
  trigger: None, closed. Reopen if a later release prints the code again.
  upstream: https://github.com/kobaltedev/kobalte/issues/824 (menu items) and https://github.com/kobaltedev/kobalte/issues/812#issuecomment-7339227580 (`Select.Label`)

## The Combobox count announcement returns text for one option only

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/combobox`
  summary: On 2.0.0, the default `countAnnouncement` returned text for one option only; two or more options announced an empty string. The wrapper passed complete English `translations`.
  resolution: Kobalte 2.2.0 `countAnnouncement` returns `"${optionCount} options available"` for the default branch (`combobox-base/405040af.jsx:270-273`). The wrapper dropped the translations constant.
  trigger: None, closed. Reopen if a later release drops the default-branch return.
  upstream: https://github.com/kobaltedev/kobalte/issues/825 (filed 2026-12-02)
