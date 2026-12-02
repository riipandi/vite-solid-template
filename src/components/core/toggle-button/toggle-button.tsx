import { ToggleButton as KToggleButton } from '@kobalte/core/toggle-button'
import type { JSX } from '@solidjs/web'
import type { ComponentProps } from 'solid-js'
import { Button } from '../button'
import type { ButtonProps } from '../button'

/** What a render-prop child receives. */
export type ToggleButtonState = { pressed: () => boolean }

/**
 * A button that stays on or off, on Kobalte's ToggleButton
 * (`https://kobalte.dev/docs/core/components/toggle-button`), drawn as a Reshaped
 * Button (`https://www.reshaped.so/docs/components/button`): every Button prop
 * applies (`variant`, `color`, `size`, `icon`, `rounded`, `raised`, …), and a
 * pressed button takes a stronger fill. State comes from Kobalte: `pressed` and
 * `defaultPressed` with `onChange(pressed)`; the element has `aria-pressed` and
 * `data-pressed`. Space and Enter toggle it. An icon-only toggle needs an
 * `aria-label`.
 */
export type ToggleButtonProps = Omit<ButtonProps, 'href' | 'children'> &
  Pick<ComponentProps<typeof KToggleButton>, 'pressed' | 'defaultPressed' | 'onChange'> & {
    children?: JSX.Element | ((state: ToggleButtonState) => JSX.Element)
  }

export function ToggleButton(props: ToggleButtonProps) {
  return <KToggleButton as={Button} {...props} />
}
