import { Switch as KSwitch } from '@kobalte/core/switch'
import { createContext, omit, useContext } from 'solid-js'
import type { Accessor, ComponentProps } from 'solid-js'
import { field } from '#/styles/utils.css.ts'
import { switchControl, switchRoot, switchText, switchThumb } from './switch.css.ts'

export type SwitchSize = 'small' | 'medium' | 'large'

type SwitchContextValue = { size: Accessor<SwitchSize>; reversed: Accessor<boolean> }

const SwitchContext = createContext<SwitchContextValue>({
  size: () => 'medium',
  reversed: () => false
})

/** Description and error message take the medium or the large type, as the field does. */
const fieldSize = (size: SwitchSize) => (size === 'large' ? 'large' : 'medium')

/**
 * An on and off toggle, on Kobalte's Switch
 * (`https://kobalte.dev/docs/core/components/switch`) with the look of Reshaped's
 * Switch (`https://www.reshaped.so/docs/components/switch`). State comes from
 * Kobalte: `checked` and `defaultChecked` with `onChange(checked)`,
 * `validationState`, `disabled`, `readOnly`, `required`. Anatomy: `Switch.Input`
 * (put it before the control), `.Control` (the pill and its thumb), `.Label`,
 * `.Description`, `.ErrorMessage`. Space toggles it.
 */
export type SwitchProps = ComponentProps<typeof KSwitch> & {
  /** @default 'medium' */
  size?: SwitchSize
  /** Put the pill after the label. */
  reversed?: boolean
}

function SwitchRoot(props: SwitchProps) {
  const rest = omit(props, 'size', 'reversed', 'class')
  const size = () => props.size ?? 'medium'
  const reversed = () => Boolean(props.reversed)

  return (
    <SwitchContext value={{ size, reversed }}>
      <KSwitch
        {...rest}
        class={[
          switchRoot({ size: size(), reversed: reversed() }),
          field.root[fieldSize(size())],
          props.class
        ]}
      />
    </SwitchContext>
  )
}

function SwitchInput(props: ComponentProps<typeof KSwitch.Input>) {
  return <KSwitch.Input {...props} />
}

/** The pill with its thumb. */
function SwitchControl(props: ComponentProps<typeof KSwitch.Control>) {
  const context = useContext(SwitchContext)
  const rest = omit(props, 'class', 'children')

  return (
    <KSwitch.Control
      {...rest}
      class={[switchControl({ reversed: context.reversed() }), props.class]}
    >
      <KSwitch.Thumb class={switchThumb} />
    </KSwitch.Control>
  )
}

function SwitchLabel(props: ComponentProps<typeof KSwitch.Label>) {
  const context = useContext(SwitchContext)
  const rest = omit(props, 'class')

  return (
    <KSwitch.Label {...rest} class={[switchText({ reversed: context.reversed() }), props.class]} />
  )
}

function SwitchDescription(props: ComponentProps<typeof KSwitch.Description>) {
  const context = useContext(SwitchContext)
  const rest = omit(props, 'class')

  return (
    <KSwitch.Description
      {...rest}
      class={[
        switchText({ reversed: context.reversed() }),
        field.description[fieldSize(context.size())],
        props.class
      ]}
    />
  )
}

function SwitchErrorMessage(props: ComponentProps<typeof KSwitch.ErrorMessage>) {
  const context = useContext(SwitchContext)
  const rest = omit(props, 'class')

  return (
    <KSwitch.ErrorMessage
      {...rest}
      class={[
        switchText({ reversed: context.reversed() }),
        field.errorMessage[fieldSize(context.size())],
        props.class
      ]}
    />
  )
}

export const Switch = Object.assign(SwitchRoot, {
  Input: SwitchInput,
  Control: SwitchControl,
  Label: SwitchLabel,
  Description: SwitchDescription,
  ErrorMessage: SwitchErrorMessage
})
