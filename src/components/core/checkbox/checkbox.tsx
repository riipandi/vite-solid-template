import { Checkbox as KCheckbox, useCheckboxContext } from '@kobalte/core/checkbox'
import type { JSX } from '@solidjs/web'
import {
  createContext,
  createSignal,
  createUniqueId,
  omit,
  onSettled,
  Show,
  useContext
} from 'solid-js'
import type { Accessor, ComponentProps, Setter } from 'solid-js'
import IconCheck from '~icons/keyline-icons/check'
import IconMinus from '~icons/keyline-icons/minus'
import { Icon } from '#/components/extra/icon'
import { field } from '#/styles/utils.css.ts'
import { groupItems } from './checkbox-group.css.ts'
import { choiceMark, choiceRoot, choiceText, choiceControl } from './checkbox.css.ts'

export type CheckboxSize = 'small' | 'medium' | 'large'

const CheckboxContext = createContext<{ size: Accessor<CheckboxSize> }>({ size: () => 'medium' })

/** Label, description, and error message take the medium or the large type, as the field does. */
const fieldSize = (size: CheckboxSize) => (size === 'large' ? 'large' : 'medium')

/** Glyph size in units per checkbox size: one step under the control box. */
const glyphUnits = { small: 3, medium: 4, large: 5 } as const

type CheckboxGroupContextValue = {
  value: Accessor<string[]>
  toggle: (value: string, checked: boolean) => void
  name: Accessor<string | undefined>
  disabled: Accessor<boolean | undefined>
  validationState: Accessor<'valid' | 'invalid' | undefined>
  size: Accessor<CheckboxSize | undefined>
  direction: Accessor<'row' | 'column'>
  /** Which parts are mounted, so the group only points at ids that exist. */
  ids: { label: string; description: string; error: string }
  parts: { label: Accessor<boolean>; description: Accessor<boolean>; error: Accessor<boolean> }
  mount: { label: Setter<boolean>; description: Setter<boolean>; error: Setter<boolean> }
}

const CheckboxGroupContext = createContext<CheckboxGroupContextValue | null>(null)

/**
 * A control that toggles between checked and not checked, on Kobalte's Checkbox
 * (`https://kobalte.dev/docs/core/components/checkbox`) with the look of Reshaped's
 * Checkbox (`https://www.reshaped.so/docs/components/checkbox`). State comes from
 * Kobalte: `checked` and `defaultChecked` with `onChange(checked)`,
 * `indeterminate`, `validationState`, `disabled`, `readOnly`, `required`. Anatomy:
 * `Checkbox.Input` (put it before the control), `.Control` (the box, with its
 * check or dash), `.Label`, `.Description`, `.ErrorMessage`. Inside a
 * `CheckboxGroup`, a Checkbox with a `value` is checked from the group's value.
 */
export type CheckboxProps = ComponentProps<typeof KCheckbox> & {
  /** @default 'medium' */
  size?: CheckboxSize
}

function CheckboxRoot(props: CheckboxProps) {
  const group = useContext(CheckboxGroupContext)
  const rest = omit(
    props,
    'size',
    'class',
    'checked',
    'defaultChecked',
    'onChange',
    'name',
    'disabled',
    'validationState'
  )
  const size = () => props.size ?? group?.size() ?? 'medium'
  const inGroup = () => group !== null && props.value !== undefined

  return (
    <CheckboxContext value={{ size }}>
      <KCheckbox
        {...rest}
        class={[choiceRoot({ size: size() }), field.root[fieldSize(size())], props.class]}
        checked={inGroup() ? group!.value().includes(props.value!) : props.checked}
        defaultChecked={inGroup() ? undefined : props.defaultChecked}
        onChange={(checked) => {
          if (inGroup()) group!.toggle(props.value!, checked)
          props.onChange?.(checked)
        }}
        name={props.name ?? group?.name()}
        disabled={props.disabled ?? group?.disabled()}
        validationState={props.validationState ?? group?.validationState()}
      />
    </CheckboxContext>
  )
}

function CheckboxInput(props: ComponentProps<typeof KCheckbox.Input>) {
  return <KCheckbox.Input {...props} />
}

/** The box: draws a check when checked and a dash when indeterminate. */
function CheckboxControl(props: ComponentProps<typeof KCheckbox.Control>) {
  const context = useContext(CheckboxContext)
  const checkbox = useCheckboxContext()
  const rest = omit(props, 'class', 'children')

  return (
    <KCheckbox.Control {...rest} class={[choiceControl, props.class]}>
      <KCheckbox.Indicator class={choiceMark}>
        <Icon
          svg={checkbox.indeterminate() ? IconMinus : IconCheck}
          size={glyphUnits[context.size()]}
        />
      </KCheckbox.Indicator>
    </KCheckbox.Control>
  )
}

function CheckboxLabel(props: ComponentProps<typeof KCheckbox.Label>) {
  const rest = omit(props, 'class')

  return <KCheckbox.Label {...rest} class={[choiceText, props.class]} />
}

function CheckboxDescription(props: ComponentProps<typeof KCheckbox.Description>) {
  const context = useContext(CheckboxContext)
  const rest = omit(props, 'class')

  return (
    <KCheckbox.Description
      {...rest}
      class={[choiceText, field.description[fieldSize(context.size())], props.class]}
    />
  )
}

function CheckboxErrorMessage(props: ComponentProps<typeof KCheckbox.ErrorMessage>) {
  const context = useContext(CheckboxContext)
  const rest = omit(props, 'class')

  return (
    <KCheckbox.ErrorMessage
      {...rest}
      class={[choiceText, field.errorMessage[fieldSize(context.size())], props.class]}
    />
  )
}

export const Checkbox = Object.assign(CheckboxRoot, {
  Input: CheckboxInput,
  Control: CheckboxControl,
  Label: CheckboxLabel,
  Description: CheckboxDescription,
  ErrorMessage: CheckboxErrorMessage
})

/**
 * Several checkboxes that share one value, a list of strings. Kobalte has no
 * checkbox group, so this is built over Kobalte's Checkbox: it supplies the
 * checked state, the `name`, `disabled`, and `validationState` to the checkboxes
 * inside it that have a `value`, and is a labelled `role="group"`. Anatomy:
 * `CheckboxGroup.Label`, `.Items` (the checkboxes), `.Description`,
 * `.ErrorMessage` (shown when invalid).
 */
export type CheckboxGroupProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'onChange' | 'role'> & {
  /** The checked values. Controlled; pair it with `onChange`. */
  value?: string[]
  /** The checked values when first rendered. */
  defaultValue?: string[]
  onChange?: (value: string[]) => void
  /** Submitted with each checked value in an HTML form. */
  name?: string
  disabled?: boolean
  validationState?: 'valid' | 'invalid'
  /** The size of every checkbox that sets none. */
  size?: CheckboxSize
  /** How the checkboxes line up. @default 'column' */
  direction?: 'row' | 'column'
}

function CheckboxGroupRoot(props: CheckboxGroupProps) {
  const rest = omit(
    props,
    'value',
    'defaultValue',
    'onChange',
    'name',
    'disabled',
    'validationState',
    'size',
    'direction',
    'class'
  )
  const [internal, setInternal] = createSignal<string[]>(() => props.defaultValue ?? [])
  const [label, setLabel] = createSignal(false)
  const [description, setDescription] = createSignal(false)
  const [error, setError] = createSignal(false)
  const ids = {
    label: createUniqueId(),
    description: createUniqueId(),
    error: createUniqueId()
  }
  const value = () => props.value ?? internal()
  const describedBy = () =>
    [description() && ids.description, error() && ids.error].filter(Boolean).join(' ') || undefined

  return (
    <CheckboxGroupContext
      value={{
        value,
        toggle: (item, checked) => {
          const next = checked
            ? [...value().filter((v) => v !== item), item]
            : value().filter((v) => v !== item)
          setInternal(next)
          props.onChange?.(next)
        },
        name: () => props.name,
        disabled: () => props.disabled,
        validationState: () => props.validationState,
        size: () => props.size,
        direction: () => props.direction ?? 'column',
        ids,
        parts: { label, description, error },
        mount: { label: setLabel, description: setDescription, error: setError }
      }}
    >
      <div
        {...rest}
        role='group'
        class={[field.root[fieldSize(props.size ?? 'medium')], props.class]}
        aria-labelledby={label() ? ids.label : undefined}
        aria-describedby={describedBy()}
        data-disabled={props.disabled ? '' : undefined}
        data-invalid={props.validationState === 'invalid' ? '' : undefined}
      />
    </CheckboxGroupContext>
  )
}

/** A part tells the group it is mounted, so the group only points at ids that exist. */
function useMounted(set: Setter<boolean>) {
  onSettled(() => {
    set(true)
    return () => set(false)
  })
}

function CheckboxGroupLabel(props: JSX.HTMLAttributes<HTMLSpanElement>) {
  const group = useContext(CheckboxGroupContext)!
  const rest = omit(props, 'class')
  useMounted(group.mount.label)

  return (
    <span
      {...rest}
      id={group.ids.label}
      class={[field.label[fieldSize(group.size() ?? 'medium')], props.class]}
    />
  )
}

function CheckboxGroupItems(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const group = useContext(CheckboxGroupContext)!
  const rest = omit(props, 'class')

  return <div {...rest} class={[groupItems[group.direction()], props.class]} />
}

function CheckboxGroupDescription(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const group = useContext(CheckboxGroupContext)!
  const rest = omit(props, 'class')
  useMounted(group.mount.description)

  return (
    <div
      {...rest}
      id={group.ids.description}
      class={[field.description[fieldSize(group.size() ?? 'medium')], props.class]}
      data-disabled={group.disabled() ? '' : undefined}
    />
  )
}

function GroupErrorText(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const group = useContext(CheckboxGroupContext)!
  const rest = omit(props, 'class')
  useMounted(group.mount.error)

  return (
    <div
      {...rest}
      id={group.ids.error}
      class={[field.errorMessage[fieldSize(group.size() ?? 'medium')], props.class]}
    />
  )
}

/** Rendered only while the group is invalid. */
function CheckboxGroupErrorMessage(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const group = useContext(CheckboxGroupContext)!

  return (
    <Show when={group.validationState() === 'invalid'}>
      <GroupErrorText {...props} />
    </Show>
  )
}

export const CheckboxGroup = Object.assign(CheckboxGroupRoot, {
  Label: CheckboxGroupLabel,
  Items: CheckboxGroupItems,
  Description: CheckboxGroupDescription,
  ErrorMessage: CheckboxGroupErrorMessage
})
