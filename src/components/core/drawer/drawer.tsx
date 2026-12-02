import { Drawer as KDrawer } from '@kobalte/core/drawer'
import { omit } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import { unit } from '#/styles/tokens.css.ts'
import { surface } from '#/styles/utils.css.ts'
import { Dialog } from '../dialog'
import type { DialogTriggerProps } from '../dialog'
import { overlay, panel } from './drawer.css.ts'

export type DrawerPosition = 'start' | 'end' | 'top' | 'bottom'

const sides = { start: 'left', end: 'right', top: 'top', bottom: 'bottom' } as const

/**
 * A panel that slides in from an edge of the window, on Kobalte's Drawer
 * (`https://kobalte.dev/docs/core/components/drawer`), which is a Dialog with drag
 * to dismiss, and the look of Reshaped's side and bottom Modal
 * (`https://www.reshaped.so/docs/components/modal`). Everything a Dialog does it
 * does: focus stays inside, the page does not scroll, `Escape` or a press on the
 * backdrop closes it, and focus goes back to the trigger. A drag toward the edge
 * closes it too, and Kobalte's snap points (`snapPoints`, `defaultSnapPoint`,
 * `activeSnapPoint`) are accepted. State comes from Kobalte: `open`, `defaultOpen`,
 * `onOpenChange(open)`, `modal`. The parts are the Dialog's (`Drawer.Title`,
 * `Drawer.Description`, `Drawer.CloseButton`), since they share its context.
 * `Drawer.Content` renders the portal, the backdrop, and the panel.
 */
export type DrawerProps = Omit<ComponentProps<typeof KDrawer>, 'side'> & {
  /** The edge it slides in from; `start` and `end` are the left and right edges. @default 'end' */
  position?: DrawerPosition
}

function DrawerRoot(props: DrawerProps) {
  const rest = omit(props, 'position')

  return <KDrawer {...rest} side={sides[props.position ?? 'end']} />
}

export type DrawerContentProps = ComponentProps<typeof KDrawer.Content> & {
  /** A CSS width for `start` and `end`, a CSS height for `top` and `bottom`. @default '25rem' (a side panel), content height (top and bottom) */
  size?: string
  /** Panel padding, in units. @default 4 */
  padding?: number
}

function DrawerContent(props: DrawerContentProps) {
  const rest = omit(props, 'size', 'padding', 'class', 'style')
  const drawer = KDrawer.useContext()

  const sizing = () => {
    const horizontal = drawer.side() === 'left' || drawer.side() === 'right'

    return {
      padding: `calc(${unit.x1} * ${props.padding ?? 4})`,
      ...(props.size ? { [horizontal ? 'width' : 'height']: props.size } : {}),
      ...(typeof props.style === 'object' ? props.style : {})
    }
  }

  return (
    <KDrawer.Portal>
      <KDrawer.Overlay class={overlay} />
      <KDrawer.Content
        {...rest}
        class={[surface({ rounded: 'large' }), panel, props.class]}
        style={sizing()}
      />
    </KDrawer.Portal>
  )
}

export const Drawer = Object.assign(DrawerRoot, {
  Trigger: Dialog.Trigger,
  Content: DrawerContent,
  Title: Dialog.Title,
  Description: Dialog.Description,
  CloseButton: Dialog.CloseButton
})

export type DrawerTriggerProps = DialogTriggerProps
