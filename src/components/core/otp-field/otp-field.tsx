import { OTPField as KOTPField, useOTPFieldContext } from '@kobalte/core/otp-field'
import { createContext, createSignal, omit, onSettled, Repeat, useContext } from 'solid-js'
import type { Accessor, ComponentProps, Setter } from 'solid-js'
import type { ControlSize } from '#/styles/types.ts'
import { control, field } from '#/styles/utils.css.ts'
import { caret, cell, cells, label, root } from './otp-field.css.ts'

export type OtpFieldSize = ControlSize
export type OtpFieldVariant = 'outline' | 'faded'
/** Which characters the field accepts. */
export type OtpFieldMode = 'numeric' | 'alphabetic' | 'alphanumeric'

type OtpFieldContextValue = {
  size: Accessor<OtpFieldSize>
  variant: Accessor<OtpFieldVariant>
  mode: Accessor<OtpFieldMode>
  /** Which parts are mounted, so the input only points at ids that exist. */
  parts: { label: Accessor<boolean>; description: Accessor<boolean>; error: Accessor<boolean> }
  mount: { label: Setter<boolean>; description: Setter<boolean>; error: Setter<boolean> }
}

const OtpFieldContext = createContext<OtpFieldContextValue>({
  size: () => 'medium',
  variant: () => 'outline',
  mode: () => 'numeric',
  parts: { label: () => false, description: () => false, error: () => false },
  mount: { label: () => false, description: () => false, error: () => false }
})

const patterns: Record<OtpFieldMode, string> = {
  numeric: '^\\d*$',
  alphabetic: '^[a-zA-Z]*$',
  alphanumeric: '^[a-zA-Z0-9]*$'
}

const fieldSize = (size: OtpFieldSize) =>
  size === 'large' || size === 'xlarge' ? 'large' : 'medium'

/**
 * A one-time code entered into one cell per character, on Kobalte's OTPField
 * (`https://kobalte.dev/docs/core/components/otp-field`) with the cell look of
 * Reshaped's PinField (`https://www.reshaped.so/docs/components/pin-field`).
 * Kobalte names the length `maxLength` and reports the finished code through
 * `onComplete`. A single transparent input takes the typing and the paste; the
 * cells are a picture of its value and are hidden from assistive technology.
 * Anatomy: `OtpField.Label`, `.Input` (the cells), `.Description`, `.ErrorMessage`.
 */
export type OtpFieldProps = ComponentProps<typeof KOTPField> & {
  /** Cell height and type size; a cell is as tall as a Button of that size. @default 'medium' */
  size?: OtpFieldSize
  /** @default 'outline' */
  variant?: OtpFieldVariant
  /** @default 'numeric' */
  mode?: OtpFieldMode
}

function OtpFieldRoot(props: OtpFieldProps) {
  const rest = omit(props, 'size', 'variant', 'mode', 'class')
  const size = () => props.size ?? 'medium'
  const [label, setLabel] = createSignal(false)
  const [description, setDescription] = createSignal(false)
  const [error, setError] = createSignal(false)

  return (
    <OtpFieldContext
      value={{
        size,
        variant: () => props.variant ?? 'outline',
        mode: () => props.mode ?? 'numeric',
        parts: { label, description, error },
        mount: { label: setLabel, description: setDescription, error: setError }
      }}
    >
      <KOTPField {...rest} class={[root, field.root[fieldSize(size())], props.class]} />
    </OtpFieldContext>
  )
}

/** Kobalte's OTP input does not point at its label, description, or error message, so each part says when it is mounted. */
function useMounted(set: Setter<boolean>) {
  onSettled(() => {
    set(true)
    return () => set(false)
  })
}

function OtpFieldLabel(props: ComponentProps<typeof KOTPField.Label>) {
  const context = useContext(OtpFieldContext)
  const rest = omit(props, 'class')
  useMounted(context.mount.label)

  return (
    <KOTPField.Label
      {...rest}
      class={[field.label[fieldSize(context.size())], label, props.class]}
    />
  )
}

function OtpFieldDescription(props: ComponentProps<typeof KOTPField.Description>) {
  const context = useContext(OtpFieldContext)
  const rest = omit(props, 'class')
  useMounted(context.mount.description)

  return (
    <KOTPField.Description
      {...rest}
      class={[field.description[fieldSize(context.size())], props.class]}
    />
  )
}

function OtpFieldErrorMessage(props: ComponentProps<typeof KOTPField.ErrorMessage>) {
  const context = useContext(OtpFieldContext)
  const rest = omit(props, 'class')
  useMounted(context.mount.error)

  return (
    <KOTPField.ErrorMessage
      {...rest}
      class={[field.errorMessage[fieldSize(context.size())], props.class]}
    />
  )
}

function OtpFieldCell(props: { index: number }) {
  const context = useContext(OtpFieldContext)
  const otp = useOTPFieldContext()
  const character = () => otp.value()[props.index]
  const active = () => otp.isFocused() && otp.activeSlots().includes(props.index)
  const showCaret = () => active() && otp.isInserting() && otp.activeSlots()[0] === props.index

  return (
    <div
      aria-hidden='true'
      class={[
        control({ size: context.size(), variant: context.variant() }),
        cell({ size: context.size() })
      ]}
      data-active={active() ? '' : undefined}
    >
      {showCaret() ? <span class={caret} /> : character()}
    </div>
  )
}

/**
 * Renders Kobalte's input and one cell per character. `pattern` and `inputmode`
 * follow the root's `mode`; any native `<input>` attribute, such as `name`,
 * goes to the input.
 */
export type OtpFieldInputProps = ComponentProps<typeof KOTPField.Input>

function OtpFieldInput(props: OtpFieldInputProps) {
  const context = useContext(OtpFieldContext)
  const otp = useOTPFieldContext()
  const rest = omit(props, 'class')
  const describedBy = () =>
    [
      context.parts.description() && otp.generateId('description'),
      context.parts.error() && otp.generateId('error-message')
    ]
      .filter(Boolean)
      .join(' ') || undefined

  return (
    <div class={[cells, props.class]}>
      <KOTPField.Input
        aria-labelledby={context.parts.label() ? otp.generateId('label') : undefined}
        aria-describedby={describedBy()}
        autocomplete='one-time-code'
        inputmode={context.mode() === 'numeric' ? 'numeric' : 'text'}
        pattern={patterns[context.mode()]}
        {...rest}
      />
      <Repeat count={otp.maxLength()}>{(index) => <OtpFieldCell index={index} />}</Repeat>
    </div>
  )
}

export const OtpField = Object.assign(OtpFieldRoot, {
  Label: OtpFieldLabel,
  Input: OtpFieldInput,
  Description: OtpFieldDescription,
  ErrorMessage: OtpFieldErrorMessage
})
