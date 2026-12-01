import { Button as KButton } from '@kobalte/core/button'
import { omit } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import { button, variants } from './button.css.ts'

export type ButtonVariant = keyof typeof variants
export type ButtonProps = ComponentProps<typeof KButton> & { variant?: ButtonVariant }

export function Button(props: ButtonProps) {
  const baseProps = omit(props, 'variant', 'class')

  return (
    <KButton {...baseProps} class={[button, variants[props.variant ?? 'primary'], props.class]} />
  )
}
