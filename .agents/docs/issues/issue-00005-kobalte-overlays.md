---
status: open
created: 2026-12-02T13:10:00+07:00
updated: 2026-12-30T01:58:03+07:00
summary: 'Kobalte 2.2.0 focuses a non-modal Popover, attaches the Toast region hotkey, and renders Toast as `div role="status"`. The Tooltip root still seeds `placement` once through `untrack`, so a later change is not followed. The count matches the items listed.'
count: 4
---

# Kobalte Popover, Toast, and Tooltip defects

> Found while building `src/components/core/popover`, `toast`, and `tooltip`. Evidence for the open item is in `node_modules/@kobalte/core@2.2.0/dist`.

## A non-modal Popover has no focus management

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/popover`
  summary: On 2.0.0, a non-modal popover never moved focus in or out: `createFocusTrap` ran only when modal, and a click cancelled `pointerdown` on the trigger. The wrapper made the popover modal by default.
  resolution: Kobalte 2.2.0 focuses the content on open when the popover is not modal (`popover/5a9c1fa6.jsx:125-135`) and returns focus on close unless the user interacted outside (`:83-88`). The wrapper still defaults `modal` to `true` as Reshaped's click popover, documented in `popover.tsx`; that is a product choice, not a workaround for missing focus.
  trigger: None, closed. Reopen if a later release drops non-modal focus management.
  upstream: https://github.com/kobaltedev/kobalte/issues/818 (filed 2026-12-02)

## The Toast region hotkey is never attached

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/toast`
  summary: On 2.0.0, `ToastList` attached the Alt + T listener in an effect that depended on `hotkey` only and returned when the list ref was still empty, so the listener never attached. The wrapper handed the keys over once more after mount.
  resolution: Kobalte 2.2.0 reads `[context.hotkey(), ref()]` in the effect (`toast/index.jsx:106`). The wrapper dropped the `onSettled` rewrite.
  trigger: None, closed. Reopen if a later release leaves the hotkey unattached.
  upstream: https://github.com/kobaltedev/kobalte/issues/819 (filed 2026-12-02)

## Toast renders `li role="status"`, which axe rejects

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/toast`
  summary: On 2.0.0, `ToastRoot` was `as: "li"` with `role: "status"`, and axe reported `aria-allowed-role`. The wrapper rendered the toast and its list as `div`.
  resolution: Kobalte 2.2.0 toast is `as="div" role="status"` (`toast/index.jsx:484`) and the list is `as="div"` (`:139`). The wrapper dropped `as='div'`.
  trigger: None, closed. Reopen if a later release restores `li role="status"`.
  upstream: https://github.com/kobaltedev/kobalte/issues/820 (filed 2026-12-02)

## The Tooltip root reads `placement` in its body

- status: open
  area: `src/components/core/tooltip`
  summary: `TooltipRoot` starts `createSignal(untrack(() => others.placement))` (`tooltip/index.jsx:74`). The `untrack` silences `STRICT_READ_UNTRACKED`, but the copy it keeps for the safe area never follows a later `placement` change. The tooltip Playground remounts the tooltip when its position control changes (`<Show keyed>`).
  plan: `plan-00002-reshaped-parity-components.md`, phase 8 (D47)
  trigger: a Kobalte release that reads `placement` in a tracking scope and updates the signal; then the keyed `Show` in the Playground goes.
  upstream: https://github.com/kobaltedev/kobalte/issues/821 (filed 2026-12-02; covers Tooltip, Menu, and HoverCard)
