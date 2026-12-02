import { NumberField as KNumberField } from '@kobalte/core/number-field'
import type { NumberFieldRootOptions } from '@kobalte/core/number-field'
import type { JSX } from '@solidjs/web'
import { createContext, omit, Show, useContext } from 'solid-js'
import type { Accessor, ComponentProps } from 'solid-js'
import IconChevronDown from '~icons/keyline-icons/chevron-down'
import IconChevronUp from '~icons/keyline-icons/chevron-up'
import IconMinus from '~icons/keyline-icons/minus'
import IconPlus from '~icons/keyline-icons/plus'
import { Icon } from '#/components/extra/icon'
import type { IconGlyph } from '#/components/extra/icon'
import { control, field } from '#/styles/utils.css.ts'
import { adornment, affix, box as textBox, input } from '../text-field/text-field.css.ts'
import { fieldSize, glyphUnits } from '../text-field/text-field.tsx'
import type { TextFieldSize, TextFieldVariant } from '../text-field/text-field.tsx'
import { box, mouseGlyph, reserve, stepper, steppers, touchGlyph } from './number-field.css.ts'

export type NumberFieldSize = TextFieldSize
export type NumberFieldVariant = TextFieldVariant

type NumberFieldContextValue = {
  size: Accessor<NumberFieldSize>
  variant: Accessor<NumberFieldVariant>
  incrementAriaLabel: Accessor<string>
  decrementAriaLabel: Accessor<string>
}

const NumberFieldContext = createContext<NumberFieldContextValue>({
  size: () => 'medium',
  variant: () => 'outline',
  incrementAriaLabel: () => 'Increase',
  decrementAriaLabel: () => 'Decrease'
})

/**
 * A number input with its label, description, error message, and a pair of
 * stepper buttons, on Kobalte's NumberField
 * (`https://kobalte.dev/docs/core/components/number-field`) with the look of
 * Reshaped's NumberField (`https://www.reshaped.so/docs/components/number-field`),
 * which shares the text field's box. State comes from Kobalte: the formatted
 * `value`, `defaultValue`, and `onChange(value)` (a string, or a number when `format` is off), with `onRawValueChange(number)`
 * reporting the number (`rawValue` is left out: Kobalte 2.0 never applies a
 * later change of it), `minValue`, `maxValue`, `step`, `largeStep`, `formatOptions`, `validationState`,
 * `disabled`, `readOnly`, `required`. The arrow keys step, `PageUp` and
 * `PageDown` take the large step, `Home` and `End` jump to the limits. Anatomy:
 * `NumberField.Label`, `.Input` (draws the box and the steppers), `.HiddenInput`
 * (the raw value in a form), `.Description`, `.ErrorMessage`. The steppers are not
 * tab stops, as in Kobalte; they are named by `incrementAriaLabel` and
 * `decrementAriaLabel`.
 */
export type NumberFieldProps = Omit<NumberFieldRootOptions, 'rawValue'> &
  Omit<JSX.HTMLAttributes<HTMLDivElement>, keyof NumberFieldRootOptions> & {
    /** Height and type size; a field and a Button of one size are one height. @default 'medium' */
    size?: NumberFieldSize
    /** `headless` draws no box, for a field inside a surface that supplies one. @default 'outline' */
    variant?: NumberFieldVariant
    /** Accessible name of the increase stepper. @default 'Increase' */
    incrementAriaLabel?: string
    /** Accessible name of the decrease stepper. @default 'Decrease' */
    decrementAriaLabel?: string
  }

function NumberFieldRoot(props: NumberFieldProps) {
  const rest = omit(props, 'size', 'variant', 'incrementAriaLabel', 'decrementAriaLabel', 'class')
  const size = () => props.size ?? 'medium'

  return (
    <NumberFieldContext
      value={{
        size,
        variant: () => props.variant ?? 'outline',
        incrementAriaLabel: () => props.incrementAriaLabel ?? 'Increase',
        decrementAriaLabel: () => props.decrementAriaLabel ?? 'Decrease'
      }}
    >
      <KNumberField {...rest} class={[field.root[fieldSize(size())], props.class]} />
    </NumberFieldContext>
  )
}

function NumberFieldLabel(props: ComponentProps<typeof KNumberField.Label>) {
  const context = useContext(NumberFieldContext)
  const rest = omit(props, 'class')

  return (
    <KNumberField.Label {...rest} class={[field.label[fieldSize(context.size())], props.class]} />
  )
}

function NumberFieldDescription(props: ComponentProps<typeof KNumberField.Description>) {
  const context = useContext(NumberFieldContext)
  const rest = omit(props, 'class')

  return (
    <KNumberField.Description
      {...rest}
      class={[field.description[fieldSize(context.size())], props.class]}
    />
  )
}

function NumberFieldErrorMessage(props: ComponentProps<typeof KNumberField.ErrorMessage>) {
  const context = useContext(NumberFieldContext)
  const rest = omit(props, 'class')

  return (
    <KNumberField.ErrorMessage
      {...rest}
      class={[field.errorMessage[fieldSize(context.size())], props.class]}
    />
  )
}

/**
 * `class` and `style` go to the box that draws the field; every other prop goes
 * to the `<input>`. `prefix` and `suffix` are text set off by a hairline;
 * `startSlot` holds any element. The end of the box is the steppers.
 */
export type NumberFieldInputProps = Omit<
  ComponentProps<typeof KNumberField.Input>,
  'prefix' | 'style'
> & {
  /** Glyph at the start. */
  icon?: IconGlyph
  /** Element before the value. */
  startSlot?: JSX.Element
  /** Text before the value. */
  prefix?: JSX.Element
  /** Text after the value. */
  suffix?: JSX.Element
  style?: JSX.CSSProperties
}

function NumberFieldInput(props: NumberFieldInputProps) {
  const context = useContext(NumberFieldContext)
  const rest = omit(props, 'icon', 'startSlot', 'prefix', 'suffix', 'class', 'style')
  /** A click on the box's padding or a glyph focuses the input; a stepper keeps its click. */
  const focusInput = (event: MouseEvent & { currentTarget: HTMLElement }) => {
    const target = event.target
    if (target instanceof Element && target.closest('input, button, a, select, textarea')) return
    event.preventDefault()
    event.currentTarget.querySelector('input')?.focus()
  }

  return (
    <div
      class={[
        control({ size: context.size(), variant: context.variant() }),
        textBox,
        box({ size: context.size() }),
        reserve,
        props.class
      ]}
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
      <KNumberField.Input {...rest} class={input} />
      <Show when={props.suffix}>
        <span class={affix} data-position='end'>
          {props.suffix}
        </span>
      </Show>
      <div class={steppers({ variant: context.variant() })}>
        <KNumberField.IncrementTrigger class={stepper} aria-label={context.incrementAriaLabel()}>
          <Icon
            svg={IconChevronUp}
            size={context.size() === 'small' ? 2.5 : 3}
            class={mouseGlyph}
          />
          <Icon svg={IconPlus} size={4} class={touchGlyph} />
        </KNumberField.IncrementTrigger>
        <KNumberField.DecrementTrigger class={stepper} aria-label={context.decrementAriaLabel()}>
          <Icon
            svg={IconChevronDown}
            size={context.size() === 'small' ? 2.5 : 3}
            class={mouseGlyph}
          />
          <Icon svg={IconMinus} size={4} class={touchGlyph} />
        </KNumberField.DecrementTrigger>
      </div>
    </div>
  )
}

export const NumberField = Object.assign(NumberFieldRoot, {
  Label: NumberFieldLabel,
  Input: NumberFieldInput,
  HiddenInput: KNumberField.HiddenInput,
  Description: NumberFieldDescription,
  ErrorMessage: NumberFieldErrorMessage
})
