---
status: open
created: 2026-12-02T13:10:00+07:00
updated: 2026-12-02T15:16:35+07:00
summary: 'Kobalte 2.0 non-modal Popover has no focus management; the Toast region hotkey (Alt + T) is never attached; Toast renders `li role="status"`, which axe rejects; the Tooltip root prints STRICT_READ_UNTRACKED for a reactive `placement`. The wrappers work around the first three and the story and tests account for the fourth. The count matches the items listed.'
count: 4
---

# Kobalte Popover, Toast, and Tooltip defects

> Found while building `src/components/core/popover`, `toast`, and `tooltip`; all evidence is in `node_modules/@kobalte/core@2.0.0/dist`. Filed upstream on 2026-12-02 as kobaltedev/kobalte #818 to #821, each confirmed on `main` (e3b5697). Correction from that check: Popper rewrites the Tooltip placement signal through `onCurrentPlacementChange`, so the only verified symptom of the `placement` read is the diagnostic.

## A non-modal Popover has no focus management

- status: open
  area: `src/components/core/popover`
  summary: `Popover.Trigger` cancels `pointerdown` (`popover/DNth4B1F.js:284-287`), so a click never focuses the trigger, and the only thing that moves focus in or out, `createFocusTrap`, is enabled for a modal popover only (`:117`, `enabled: isOpen && isModal`). `onOpenAutoFocus` and `onCloseAutoFocus` are wired through that trap, so a non-modal popover never calls them: focus does not enter the panel, Tab from the trigger skips it (it is portaled to the end of the body), and Escape after tabbing into it leaves focus on `body` (a probe with `@kobalte/core/popover` alone: after a click `document.activeElement` is `body`, and after Escape too). The page says "Esc: closes the popover and moves focus to the trigger". A modal popover behaves as documented. The wrapper makes the popover modal by default and keeps `modal={false}` for a panel with nothing to focus.
  plan: `plan-00002-reshaped-parity-components.md`, phase 8 (D44)
  trigger: a Kobalte release that focuses the content on open and returns focus on close without the trap; then the default can go back to non-modal.
  upstream: https://github.com/kobaltedev/kobalte/issues/818 (filed 2026-12-02)

## The Toast region hotkey is never attached

- status: open
  area: `src/components/core/toast`
  summary: `ToastList` attaches the Alt + T listener in `createEffect(() => context.hotkey(), (hotkey) => { if (!untrack(ref)) return … })` (`toast/QvDfQEx2.js:84-88`), and `ref` is a signal the list's own ref callback writes; the write has not landed when the effect first runs, so `untrack(ref)` is `undefined`, the effect returns, and it never reruns (it depends on `hotkey` only). A probe with `@kobalte/core/toast` alone: a real Alt + T and a synthetic `keydown` (`altKey`, `code: 'KeyT'`) leave focus on `body` with a toast shown; after the `hotkey` prop is given a new array the same keydown focuses the list. The region's default label reads "Notifications (alt+T)", so it advertises a shortcut that does nothing. The wrapper hands the keys over once more after mount (`onSettled`), which reruns the effect.
  plan: `plan-00002-reshaped-parity-components.md`, phase 8 (D49)
  trigger: a Kobalte release that reads the ref in the effect's compute function or attaches the listener without it; then the `onSettled` rewrite in `toast.tsx` goes.
  upstream: https://github.com/kobaltedev/kobalte/issues/819 (filed 2026-12-02)

## Toast renders `li role="status"`, which axe rejects

- status: open
  area: `src/components/core/toast`
  summary: `ToastRoot` is `as: "li"` with `role: "status"` (`toast/QvDfQEx2.js:443-445`); axe reports `aria-allowed-role` ("ARIA role status is not allowed for given element") on every toast, so a Storybook a11y gate at `error` fails each story that shows one. The wrapper renders the toast and its list as `div` (`as='div'` on `Toast` and `Toast.List`), which keeps the live region and loses the list semantics.
  plan: `plan-00002-reshaped-parity-components.md`, phase 8 (D49)
  trigger: a Kobalte release that renders a role the element allows (a `div`, or a list item without a role and a live region on the list); then the `as='div'` goes.
  upstream: https://github.com/kobaltedev/kobalte/issues/820 (filed 2026-12-02)

## The Tooltip root reads `placement` in its body

- status: open
  area: `src/components/core/tooltip`
  summary: `TooltipRoot` starts `createSignal(others.placement)` in the component body (`tooltip/DGjwfedO.js:135`), so a `placement` that arrives through a reactive prop (a Storybook `args` store, or any signal) prints `STRICT_READ_UNTRACKED` ("Reactive value read directly in `<KTooltip>`") and the copy it keeps for the safe area never follows a later change. A literal does not. A wrapper cannot fix it: any read of the prop in that body is the read the diagnostic reports. The tooltip Playground remounts the tooltip when its position control changes (`<Show keyed>`), which passes a plain value. `Popover` takes a reactive position without a diagnostic.
  plan: `plan-00002-reshaped-parity-components.md`, phase 8 (D47)
  trigger: a Kobalte release that reads `placement` in a tracking scope; then the keyed `Show` in the Playground goes.
  upstream: https://github.com/kobaltedev/kobalte/issues/821 (filed 2026-12-02; covers Tooltip, Menu, and HoverCard)
