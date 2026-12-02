import { Dialog as KDialog } from '@kobalte/core/dialog'
import { omit } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import IconX from '~icons/keyline-icons/x'
import { unit } from '#/styles/tokens.css.ts'
import { surface } from '#/styles/utils.css.ts'
import { Button } from '../button'
import type { ButtonProps } from '../button'
import { description, heading, overlay, panel, positioner } from './dialog.css.ts'

/**
 * A window over the page that asks for attention, on Kobalte's Dialog
 * (`https://kobalte.dev/docs/core/components/dialog`) with the look of Reshaped's
 * centred Modal (`https://www.reshaped.so/docs/components/modal`); the side and
 * bottom positions are `Drawer`. State comes from Kobalte: `open`, `defaultOpen`,
 * `onOpenChange(open)`, `modal`. While it is open focus stays inside, the page
 * does not scroll, `Escape` and a press on the backdrop close it, and focus goes
 * back to the trigger. `Dialog.Content` renders the portal, the backdrop, and the
 * panel, so there is no `Dialog.Portal` or `Dialog.Overlay` to write. Name the
 * dialog with `Dialog.Title`.
 */
export type DialogProps = ComponentProps<typeof KDialog>

function DialogRoot(props: DialogProps) {
  return <KDialog {...props} />
}

/** Kobalte's trigger rendered as a Button; it takes every Button prop. */
export type DialogTriggerProps = Omit<ButtonProps, 'href'>

function DialogTrigger(props: DialogTriggerProps) {
  return <KDialog.Trigger as={Button} {...props} />
}

export type DialogContentProps = ComponentProps<typeof KDialog.Content> & {
  /** A CSS width; the panel never exceeds the window. @default '25rem' */
  size?: string
  /** Panel padding, in units. @default 4 */
  padding?: number
}

function DialogContent(props: DialogContentProps) {
  const rest = omit(props, 'size', 'padding', 'class', 'style')

  const sizing = () => ({
    padding: `calc(${unit.x1} * ${props.padding ?? 4})`,
    ...(props.size ? { width: props.size } : {}),
    ...(typeof props.style === 'object' ? props.style : {})
  })

  return (
    <KDialog.Portal>
      <KDialog.Overlay class={overlay} />
      <div class={positioner}>
        <KDialog.Content
          {...rest}
          class={[surface({ rounded: 'large' }), panel, props.class]}
          style={sizing()}
        />
      </div>
    </KDialog.Portal>
  )
}

function DialogTitle(props: ComponentProps<typeof KDialog.Title>) {
  return <KDialog.Title {...props} class={[heading, props.class]} />
}

function DialogDescription(props: ComponentProps<typeof KDialog.Description>) {
  return <KDialog.Description {...props} class={[description, props.class]} />
}

/** A small ghost icon button that closes the dialog; its name is Kobalte's translated "Dismiss". */
function DialogCloseButton(props: Omit<ButtonProps, 'href' | 'icon' | 'children'>) {
  return <KDialog.CloseButton as={Button} variant='ghost' size='small' icon={IconX} {...props} />
}

export const Dialog = Object.assign(DialogRoot, {
  Trigger: DialogTrigger,
  Content: DialogContent,
  Title: DialogTitle,
  Description: DialogDescription,
  CloseButton: DialogCloseButton
})
