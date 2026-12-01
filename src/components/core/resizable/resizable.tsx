import { Resizable as KResizable } from '@kobalte/core/resizable'
import { omit } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import { handle, panel, root } from './resizable.css.ts'

export type ResizableVariant = 'bordered' | 'borderless'
export type ResizableDirection = 'row' | 'column'

/**
 * Panels with draggable handles between them, on Kobalte's Resizable
 * (`https://kobalte.dev/docs/core/components/resizable`) with the handle look of
 * Reshaped's Resizable (`https://www.reshaped.so/docs/components/resizable`).
 * Place `Resizable.Handle` between two `Resizable.Panel`s; the handle moves by
 * pointer and by the arrow keys, Home, and End. Sizes are fractions (0 to 1) or
 * pixel strings, as in Kobalte.
 */
export type ResizableProps = Omit<ComponentProps<typeof KResizable>, 'orientation'> & {
  /** Line the panels up in a row or a column. @default 'row' */
  direction?: ResizableDirection
  /** `bordered` draws a thin line, `borderless` shows one only on interaction. @default 'bordered' */
  variant?: ResizableVariant
}

function ResizableRoot(props: ResizableProps) {
  const rest = omit(props, 'direction', 'variant', 'class')

  return (
    <KResizable
      {...rest}
      orientation={props.direction === 'column' ? 'vertical' : 'horizontal'}
      class={[root, props.class]}
      data-variant={props.variant ?? 'bordered'}
    />
  )
}

function ResizablePanel(props: ComponentProps<typeof KResizable.Panel>) {
  const rest = omit(props, 'class')

  return <KResizable.Panel {...rest} class={[panel, props.class]} />
}

function ResizableHandle(props: ComponentProps<typeof KResizable.Handle>) {
  const rest = omit(props, 'class')

  return <KResizable.Handle {...rest} class={[handle, props.class]} />
}

export const Resizable = Object.assign(ResizableRoot, {
  Panel: ResizablePanel,
  Handle: ResizableHandle
})
