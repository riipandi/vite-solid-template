import { TextField as KTextField } from '@kobalte/core/text-field'
import type { JSX } from '@solidjs/web'
import { createContext, omit, Show, useContext } from 'solid-js'
import type { Accessor, ComponentProps } from 'solid-js'
import { Icon } from '#/components/extra/icon'
import type { IconGlyph } from '#/components/extra/icon'
import type { ControlSize } from '#/styles/types.ts'
import { control, field } from '#/styles/utils.css.ts'
import { adornment, affix, box, input, textarea } from './text-field.css.ts'

export type TextFieldSize = ControlSize
export type TextFieldVariant = 'outline' | 'faded' | 'headless'

/** The size and variant a field's root shares with its parts; select and combobox provide it too. */
export type FieldContextValue = {
  size: Accessor<TextFieldSize>
  variant: Accessor<TextFieldVariant>
}

export const FieldContext = createContext<FieldContextValue>({
  size: () => 'medium',
  variant: () => 'outline'
})

/** Label, description, and error message take the medium or the large type, as the field does. */
export const fieldSize = (size: TextFieldSize) =>
  size === 'large' || size === 'xlarge' ? 'large' : 'medium'

/** Glyph size in units per control size. */
export const glyphUnits = { small: 3.5, medium: 4, large: 5, xlarge: 6 } as const

/**
 * A text input with its label, description, and error message, on Kobalte's
 * TextField (`https://kobalte.dev/docs/core/components/text-field`) with the look
 * of Reshaped's TextField and TextArea
 * (`https://www.reshaped.so/docs/components/text-field`). The size and variant are
 * set once on the root and read by every part. State comes from Kobalte:
 * `validationState`, `disabled`, `readOnly`, `required`, and `value` with
 * `onChange(value)`. Anatomy: `TextField.Label`, `.Input` or `.TextArea`,
 * `.Description`, `.ErrorMessage`.
 */
export type TextFieldProps = ComponentProps<typeof KTextField> & {
  /** Height and type size; a field and a Button of one size are one height. @default 'medium' */
  size?: TextFieldSize
  /** `headless` draws no box, for a field inside a surface that supplies one. @default 'outline' */
  variant?: TextFieldVariant
}

function TextFieldRoot(props: TextFieldProps) {
  const rest = omit(props, 'size', 'variant', 'class')
  const size = () => props.size ?? 'medium'

  return (
    <FieldContext value={{ size, variant: () => props.variant ?? 'outline' }}>
      <KTextField {...rest} class={[field.root[fieldSize(size())], props.class]} />
    </FieldContext>
  )
}

function TextFieldLabel(props: ComponentProps<typeof KTextField.Label>) {
  const context = useContext(FieldContext)
  const rest = omit(props, 'class')

  return (
    <KTextField.Label {...rest} class={[field.label[fieldSize(context.size())], props.class]} />
  )
}

/**
 * Kobalte's description and error message are one component across its form
 * controls, so the text field, number field, select, and combobox share these two
 * wrappers; each root provides `FieldContext` for the size.
 */
export function FieldDescription(props: ComponentProps<typeof KTextField.Description>) {
  const context = useContext(FieldContext)
  const rest = omit(props, 'class')

  return (
    <KTextField.Description
      {...rest}
      class={[field.description[fieldSize(context.size())], props.class]}
    />
  )
}

export function FieldErrorMessage(props: ComponentProps<typeof KTextField.ErrorMessage>) {
  const context = useContext(FieldContext)
  const rest = omit(props, 'class')

  return (
    <KTextField.ErrorMessage
      {...rest}
      class={[field.errorMessage[fieldSize(context.size())], props.class]}
    />
  )
}

/**
 * `class` and `style` go to the box that draws the field; every other prop goes
 * to the `<input>`. `prefix` and `suffix` are text set off by a hairline;
 * `startSlot` and `endSlot` hold any element, such as a Button.
 */
export type TextFieldInputProps = Omit<
  ComponentProps<typeof KTextField.Input>,
  'prefix' | 'style'
> & {
  /** Glyph at the start. */
  icon?: IconGlyph
  /** Glyph at the end. */
  endIcon?: IconGlyph
  /** Element before the value. */
  startSlot?: JSX.Element
  /** Element after the value. */
  endSlot?: JSX.Element
  /** Text before the value. */
  prefix?: JSX.Element
  /** Text after the value. */
  suffix?: JSX.Element
  style?: JSX.CSSProperties
}

function TextFieldInput(props: TextFieldInputProps) {
  const context = useContext(FieldContext)
  const rest = omit(
    props,
    'icon',
    'endIcon',
    'startSlot',
    'endSlot',
    'prefix',
    'suffix',
    'class',
    'style'
  )
  /** A click on the box's padding or a glyph focuses the input; a control inside it keeps its click. */
  const focusInput = (event: MouseEvent & { currentTarget: HTMLElement }) => {
    const target = event.target
    if (target instanceof Element && target.closest('input, button, a, select, textarea')) return
    event.preventDefault()
    event.currentTarget.querySelector('input')?.focus()
  }

  return (
    <div
      class={[control({ size: context.size(), variant: context.variant() }), box, props.class]}
      style={props.style}
      onMouseDown={focusInput}
    >
      <Show when={props.icon}>
        {(glyph) => (
          <Icon svg={glyph()} size={glyphUnits[context.size()]} autoWidth class={adornment} />
        )}
      </Show>
      <Show when={props.startSlot}>
        <div class={adornment}>{props.startSlot}</div>
      </Show>
      <Show when={props.prefix}>
        <span class={affix} data-position='start'>
          {props.prefix}
        </span>
      </Show>
      <KTextField.Input {...rest} class={input} />
      <Show when={props.endIcon}>
        {(glyph) => (
          <Icon svg={glyph()} size={glyphUnits[context.size()]} autoWidth class={adornment} />
        )}
      </Show>
      <Show when={props.suffix}>
        <span class={affix} data-position='end'>
          {props.suffix}
        </span>
      </Show>
      <Show when={props.endSlot}>
        <div class={adornment}>{props.endSlot}</div>
      </Show>
    </div>
  )
}

/** The text area is the box itself: `class` and `style` land on the `<textarea>`. */
export type TextFieldTextAreaProps = ComponentProps<typeof KTextField.TextArea>

function TextFieldTextArea(props: TextFieldTextAreaProps) {
  const context = useContext(FieldContext)
  const rest = omit(props, 'class', 'rows')

  return (
    <KTextField.TextArea
      {...rest}
      rows={props.rows ?? 3}
      class={[
        control({ size: context.size(), variant: context.variant() }),
        textarea({ size: context.size(), autoResize: Boolean(props.autoResize) }),
        props.class
      ]}
    />
  )
}

export const TextField = Object.assign(TextFieldRoot, {
  Label: TextFieldLabel,
  Input: TextFieldInput,
  TextArea: TextFieldTextArea,
  Description: FieldDescription,
  ErrorMessage: FieldErrorMessage
})
