import { RadioGroup as KRadioGroup } from '@kobalte/core/radio-group'
import type { JSX } from '@solidjs/web'
import { createContext, omit, useContext } from 'solid-js'
import type { Accessor, ComponentProps } from 'solid-js'
import { field } from '#/styles/utils.css.ts'
import { groupItems } from '../checkbox/checkbox-group.css.ts'
import { choiceMark, choiceRoot, choiceText } from '../checkbox/checkbox.css.ts'
import { dot, radioControl } from './radio-group.css.ts'

export type RadioGroupSize = 'small' | 'medium' | 'large'
export type RadioGroupDirection = 'row' | 'column'

type RadioGroupContextValue = {
  size: Accessor<RadioGroupSize>
  direction: Accessor<RadioGroupDirection>
}

const RadioGroupContext = createContext<RadioGroupContextValue>({
  size: () => 'medium',
  direction: () => 'column'
})

/** Label, description, and error message take the medium or the large type, as the field does. */
const fieldSize = (size: RadioGroupSize) => (size === 'large' ? 'large' : 'medium')

/**
 * One choice out of several, on Kobalte's RadioGroup
 * (`https://kobalte.dev/docs/core/components/radio-group`) with the look of
 * Reshaped's RadioGroup and Radio (`https://www.reshaped.so/docs/components/radio`).
 * State comes from Kobalte: `value`, `defaultValue`, and `onChange(value)`,
 * `name`, `validationState`, `disabled`, `readOnly`, `required`. `direction`
 * lines the items up and sets Kobalte's `orientation`; the size is set once on
 * the group. Anatomy: `RadioGroup.Label`, `.Items` (the row or column of
 * items), `.Item` with `.ItemInput` (before the control), `.ItemControl` (the
 * circle and its dot), `.ItemLabel`, `.ItemDescription`, then `.Description` and
 * `.ErrorMessage`. Tab moves to the checked item; the arrow keys move and check.
 */
export type RadioGroupProps = Omit<ComponentProps<typeof KRadioGroup>, 'orientation'> & {
  /** @default 'medium' */
  size?: RadioGroupSize
  /** How the items line up; also the group's `aria-orientation`. @default 'column' */
  direction?: RadioGroupDirection
}

function RadioGroupRoot(props: RadioGroupProps) {
  const rest = omit(props, 'size', 'direction', 'class')
  const size = () => props.size ?? 'medium'
  const direction = () => props.direction ?? 'column'

  return (
    <RadioGroupContext value={{ size, direction }}>
      <KRadioGroup
        {...rest}
        orientation={direction() === 'row' ? 'horizontal' : 'vertical'}
        class={[field.root[fieldSize(size())], props.class]}
      />
    </RadioGroupContext>
  )
}

function RadioGroupLabel(props: ComponentProps<typeof KRadioGroup.Label>) {
  const context = useContext(RadioGroupContext)
  const rest = omit(props, 'class')

  return (
    <KRadioGroup.Label {...rest} class={[field.label[fieldSize(context.size())], props.class]} />
  )
}

/** The row or column of items; Kobalte's examples wrap them in a presentational element too. */
function RadioGroupItems(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const context = useContext(RadioGroupContext)
  const rest = omit(props, 'class')

  return (
    <div {...rest} role='presentation' class={[groupItems[context.direction()], props.class]} />
  )
}

function RadioGroupDescription(props: ComponentProps<typeof KRadioGroup.Description>) {
  const context = useContext(RadioGroupContext)
  const rest = omit(props, 'class')

  return (
    <KRadioGroup.Description
      {...rest}
      class={[field.description[fieldSize(context.size())], props.class]}
    />
  )
}

function RadioGroupErrorMessage(props: ComponentProps<typeof KRadioGroup.ErrorMessage>) {
  const context = useContext(RadioGroupContext)
  const rest = omit(props, 'class')

  return (
    <KRadioGroup.ErrorMessage
      {...rest}
      class={[field.errorMessage[fieldSize(context.size())], props.class]}
    />
  )
}

function RadioGroupItem(props: ComponentProps<typeof KRadioGroup.Item>) {
  const context = useContext(RadioGroupContext)
  const rest = omit(props, 'class')

  return (
    <KRadioGroup.Item
      {...rest}
      class={[
        choiceRoot({ size: context.size() }),
        field.root[fieldSize(context.size())],
        props.class
      ]}
    />
  )
}

function RadioGroupItemInput(props: ComponentProps<typeof KRadioGroup.ItemInput>) {
  return <KRadioGroup.ItemInput {...props} />
}

/** The circle: draws its dot when checked. */
function RadioGroupItemControl(props: ComponentProps<typeof KRadioGroup.ItemControl>) {
  const rest = omit(props, 'class', 'children')

  return (
    <KRadioGroup.ItemControl {...rest} class={[radioControl, props.class]}>
      <KRadioGroup.ItemIndicator class={[choiceMark, dot]} />
    </KRadioGroup.ItemControl>
  )
}

function RadioGroupItemLabel(props: ComponentProps<typeof KRadioGroup.ItemLabel>) {
  const rest = omit(props, 'class')

  return <KRadioGroup.ItemLabel {...rest} class={[choiceText, props.class]} />
}

function RadioGroupItemDescription(props: ComponentProps<typeof KRadioGroup.ItemDescription>) {
  const context = useContext(RadioGroupContext)
  const rest = omit(props, 'class')

  return (
    <KRadioGroup.ItemDescription
      {...rest}
      class={[choiceText, field.description[fieldSize(context.size())], props.class]}
    />
  )
}

export const RadioGroup = Object.assign(RadioGroupRoot, {
  Label: RadioGroupLabel,
  Items: RadioGroupItems,
  Description: RadioGroupDescription,
  ErrorMessage: RadioGroupErrorMessage,
  Item: RadioGroupItem,
  ItemInput: RadioGroupItemInput,
  ItemControl: RadioGroupItemControl,
  ItemLabel: RadioGroupItemLabel,
  ItemDescription: RadioGroupItemDescription
})
