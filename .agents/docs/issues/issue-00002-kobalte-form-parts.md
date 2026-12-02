---
status: open
created: 2026-12-02T07:00:00+07:00
updated: 2026-12-02T07:02:15+07:00
summary: 'Kobalte 2.0 OTP field and file field have labelling, id, role, and reactivity defects in their own source; the wrappers work around the first three. The count matches the items listed.'
count: 4
---

# Kobalte OTP field and file field defects

> Found while building `src/components/core/otp-field` and `file-field`; all evidence is in `node_modules/@kobalte/core@2.0.0/dist`.

## The OTP input is not tied to its label, description, or error message

- status: open
  area: `src/components/core/otp-field`
  summary: `OTPFieldInput` (`otp-field/index.jsx:286-292`) renders an `<input>` with no `id`, `aria-labelledby`, or `aria-describedby`, while the Label, Description, and ErrorMessage render with generated ids, so the input has no accessible name. The wrapper registers each mounted part and sets `aria-labelledby` and `aria-describedby` from `generateId`.
  plan: `plan-00002-reshaped-parity-components.md`, phase 4 (D21)
  trigger: a Kobalte release that wires the ids itself; then the registration in `otp-field.tsx` goes.
  upstream: https://github.com/kobaltedev/kobalte/issues/808 (filed 2026-12-02)

## The file field's root and file input share one id

- status: open
  area: `src/components/core/file-field`
  summary: `FileFieldRoot` renders `id={mergedProps.id}` and `FileFieldHiddenInput` renders `id={context.inputId()}`, the same value (`file-field/index.jsx`, root and hidden input), so `<label for>` resolves to the root `<div>`, which is not labellable. The wrapper gives the input an id of its own and points the label at it. The same file's `Dropzone` is `role="button" tabindex="0" aria-label="dropzone"`, which nests the trigger button; the wrapper makes it a plain group.
  plan: `plan-00002-reshaped-parity-components.md`, phase 4 (D21)
  trigger: a Kobalte release that separates the ids and the dropzone role; then the wrapper's overrides go.
  upstream: https://github.com/kobaltedev/kobalte/issues/809 (filed 2026-12-02)

## The file field root puts its own props on the DOM

- status: open
  area: `src/components/core/file-field`
  summary: `FileFieldRoot` omits only the form-control props before spreading the rest (`file-field/index.jsx`, `others`), so `multiple`, `maxFiles`, `maxFileSize`, `minFileSize`, `allowDragAndDrop`, and `translations` land on the `<div>` as attributes (`translations="[object Object]"`). Harmless to behaviour; noise in the markup.
  plan: `plan-00002-reshaped-parity-components.md`, phase 4
  trigger: a Kobalte release that omits them, or a need that makes the markup matter (a snapshot, an HTML validator in CI).
  upstream: https://github.com/kobaltedev/kobalte/issues/809 (filed 2026-12-02)

## The OTP field reads props in effect callbacks

- status: open
  area: `src/components/core/otp-field`
  summary: `createEffect(() => value(), (v) => { if (v.length === mergedProps.maxLength) mergedProps.onComplete?.(v) })` (`otp-field/index.jsx`, root) reads `maxLength` and `onComplete` in the apply callback, so a reactive prop reports `STRICT_READ_UNTRACKED` and a later change is not seen. The stories pass a literal `maxLength` (no `maxLength` control) and the typing story sets `parameters.consoleErrors: 'off'`; the unit tests pass plain values.
  plan: `plan-00002-reshaped-parity-components.md`, phase 4 (D21)
  trigger: a Kobalte release that moves the reads into the compute function; same family as `issue-00001`.
  upstream: https://github.com/kobaltedev/kobalte/issues/807 (filed 2026-12-02)
