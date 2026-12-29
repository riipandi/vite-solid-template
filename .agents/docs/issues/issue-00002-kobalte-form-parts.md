---
status: open
created: 2026-12-02T07:00:00+07:00
updated: 2026-12-30T01:58:03+07:00
summary: 'Kobalte 2.2.0 wires the OTP input to its label and the file field ids, role, and DOM props. The OTP field still reads `maxLength` and `onComplete` inside `untrack` in the apply callback, so a later change of either is not seen. The count matches the items listed.'
count: 4
---

# Kobalte OTP field and file field defects

> Found while building `src/components/core/otp-field` and `file-field`. Evidence for the open item is in `node_modules/@kobalte/core@2.2.0/dist`.

## The OTP input is not tied to its label, description, or error message

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/otp-field`
  summary: On 2.0.0, `OTPFieldInput` rendered an `<input>` with no `id`, `aria-labelledby`, or `aria-describedby`, while the Label, Description, and ErrorMessage rendered with generated ids, so the input had no accessible name. The wrapper registered each mounted part and set `aria-labelledby` and `aria-describedby` from `generateId`.
  resolution: Kobalte 2.2.0 `OTPFieldInput` takes those attributes from `createFormControlField` (`otp-field/index.jsx:84`, `:290`). The wrapper dropped the registration and the aria overrides.
  trigger: None, closed. Reopen if a later release drops the wiring.
  upstream: https://github.com/kobaltedev/kobalte/issues/808 (filed 2026-12-02)

## The file field's root and file input share one id

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/file-field`
  summary: On 2.0.0, `FileFieldRoot` rendered `id={mergedProps.id}` and `FileFieldHiddenInput` rendered `id={context.inputId()}`, the same value, so `<label for>` resolved to the root `<div>`. The wrapper gave the input an id of its own and pointed the label at it. The same file's `Dropzone` was `role="button" tabindex="0" aria-label="dropzone"`, which nested the trigger button; the wrapper made it a plain group.
  resolution: Kobalte 2.2.0 root is `role="group" id={id()}` (`file-field/index.jsx:351`), the input id is `${id()}-input` (`:334`), the label uses `for={context.inputId()}` (`:238`), and the dropzone is a plain `div` (`:147`). The wrapper dropped the id, `for`, and dropzone overrides.
  trigger: None, closed. Reopen if a later release shares the ids again.
  upstream: https://github.com/kobaltedev/kobalte/issues/809 (filed 2026-12-02)

## The file field root puts its own props on the DOM

- status: resolved (2026-12-30, Kobalte 2.2.0)
  area: `src/components/core/file-field`
  summary: On 2.0.0, `FileFieldRoot` omitted only the form-control props before spreading the rest, so `multiple`, `maxFiles`, `maxFileSize`, `minFileSize`, `allowDragAndDrop`, and `translations` landed on the `<div>` as attributes.
  resolution: Kobalte 2.2.0 omits `FILE_FIELD_ROOT_OPTION_NAMES` before the spread (`file-field/index.jsx:250-254`, `:331`).
  trigger: None, closed. Reopen if a later release puts those props on the DOM again.
  upstream: https://github.com/kobaltedev/kobalte/issues/809 (filed 2026-12-02)

## The OTP field reads props in effect callbacks

- status: open
  area: `src/components/core/otp-field`
  summary: `createEffect(() => value() ?? "", (v) => { untrack(() => { if (v.length === mergedProps.maxLength) mergedProps.onComplete?.(v) }) })` (`otp-field/index.jsx:325-328`) reads `maxLength` and `onComplete` in the apply callback. The `untrack` silences `STRICT_READ_UNTRACKED`, but a later change of either prop is not seen: the effect tracks `value` only. The stories pass a literal `maxLength`.
  plan: `plan-00002-reshaped-parity-components.md`, phase 4 (D21)
  trigger: a Kobalte release that moves the reads into the compute function.
  upstream: https://github.com/kobaltedev/kobalte/issues/807 (filed 2026-12-02)
