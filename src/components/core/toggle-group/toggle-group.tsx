import { ToggleGroup as KToggleGroup } from '@kobalte/core/toggle-group'
import type { JSX } from '@solidjs/web'
import { createContext, omit, useContext } from 'solid-js'
import type { Accessor, ComponentProps } from 'solid-js'
import { Button } from '../button'
import type { ButtonColor, ButtonProps, ButtonSize, ButtonVariant } from '../button'
import type { ToggleButtonState } from '../toggle-button'
import { item, root } from './toggle-group.css.ts'

type ToggleGroupContextValue = {
  orientation: Accessor<'horizontal' | 'vertical'>
  size: Accessor<ButtonSize>
  variant: Accessor<ButtonVariant>
  color: Accessor<ButtonProps['color']>
}

const ToggleGroupContext = createContext<ToggleGroupContextValue>({
  orientation: () => 'horizontal',
  size: () => 'medium',
  variant: () => 'outline',
  color: () => undefined
})

/**
 * A row or a column of toggle buttons joined edge to edge, on Kobalte's
 * ToggleGroup (`https://kobalte.dev/docs/core/components/toggle-group`) with the
 * look of Reshaped's ToggleButtonGroup
 * (`https://www.reshaped.so/docs/components/toggle-button-group`). State comes
 * from Kobalte: one pressed item by default (`value`, `defaultValue`, and
 * `onChange(value | null)` take a string) or any number with `multiple` (they take
 * a list of strings), plus `orientation` and `disabled`. The group is one tab
 * stop: Tab enters it, the arrow keys move between items, `Home` and `End` jump to
 * the ends, `Space` and `Enter` toggle. `size`, `variant`, and `color` style every
 * item like the Button props of the same names. An icon-only item needs an
 * `aria-label`.
 */
export type ToggleGroupProps = ComponentProps<typeof KToggleGroup> & {
  /** Height and type size of every item. @default 'medium' */
  size?: ButtonSize
  /** Render variant of every item. @default 'outline' */
  variant?: ButtonVariant
  /** Colour scheme of every item. */
  color?: ButtonColor
}

function ToggleGroupRoot(props: ToggleGroupProps) {
  const rest = omit(props, 'size', 'variant', 'color', 'class')
  const orientation = () => props.orientation ?? 'horizontal'
  const size = () => props.size ?? 'medium'

  return (
    <ToggleGroupContext
      value={{
        orientation,
        size,
        variant: () => props.variant ?? 'outline',
        color: () => props.color
      }}
    >
      <KToggleGroup
        {...rest}
        class={[root({ orientation: orientation(), size: size() }), props.class]}
      />
    </ToggleGroupContext>
  )
}

/** Every Button prop except `href`; the item's own `size`, `variant`, and `color` override the group's. */
export type ToggleGroupItemProps = Omit<ButtonProps, 'href' | 'children' | 'value'> & {
  /** A value unique in the group. */
  value: string
  /** May be a function of the item's pressed state. */
  children?: JSX.Element | ((state: ToggleButtonState) => JSX.Element)
}

function ToggleGroupItem(props: ToggleGroupItemProps) {
  const context = useContext(ToggleGroupContext)
  const rest = omit(props, 'size', 'variant', 'color', 'class')
  const variant = () => props.variant ?? context.variant()

  return (
    <KToggleGroup.Item
      as={Button}
      {...rest}
      size={props.size ?? context.size()}
      variant={variant()}
      color={props.color ?? context.color()}
      class={[
        item({
          orientation: context.orientation(),
          variant: variant() === 'outline' ? 'outline' : 'joined'
        }),
        props.class
      ]}
    />
  )
}

export const ToggleGroup = Object.assign(ToggleGroupRoot, { Item: ToggleGroupItem })
