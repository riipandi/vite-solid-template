import { createSignal } from 'solid-js'
import { expect, screen, waitFor } from 'storybook/test'
import { Text } from '#/components/extra/text'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Button } from '../button'
import { Dialog } from './dialog'
import type { DialogContentProps, DialogProps } from './dialog'

function Archive(
  props: Pick<DialogProps, 'modal' | 'defaultOpen' | 'open' | 'onOpenChange'> &
    Pick<DialogContentProps, 'size' | 'padding'> & { tall?: boolean }
) {
  return (
    <Dialog
      modal={props.modal}
      defaultOpen={props.defaultOpen}
      open={props.open}
      onOpenChange={props.onOpenChange}
    >
      <Dialog.Trigger>Open the archive</Dialog.Trigger>
      <Dialog.Content size={props.size} padding={props.padding}>
        <View gap={4}>
          <View direction='row' align='start' justify='space-between' gap={3}>
            <Dialog.Title>Vatican Secret Archives</Dialog.Title>
            <Dialog.CloseButton />
          </View>
          <Dialog.Description>
            Robert Langdon asks Vittoria Vetra to copy the Diagramma before the guards return.
          </Dialog.Description>
          {props.tall ? (
            <Text>
              {Array.from({ length: 24 }, () => 'The Path of Illumination runs through Rome.').join(
                ' '
              )}
            </Text>
          ) : null}
          <View direction='row' justify='end' gap={2}>
            <Button color='primary'>Copy the pages</Button>
          </View>
        </View>
      </Dialog.Content>
    </Dialog>
  )
}

const meta = preview.meta({
  title: 'Core Components/Dialog',
  component: Archive,
  tags: ['autodocs'],
  /** An open dialog is modal, so the docs page shows each story in its own frame. */
  parameters: { docs: { story: { inline: false, iframeHeight: '480px' } } },
  argTypes: { onOpenChange: { control: false }, open: { control: false } }
})

/** Size and padding are controls; the panel rises in over a fading backdrop and stops moving under reduced motion. */
export const Playground = meta.story({
  args: { size: '25rem', padding: 4 },
  parameters: { controls: { disable: false, include: ['size', 'padding', 'modal'] } },
  render: (args) => <Archive size={args.size} padding={args.padding} modal={args.modal} />
})

/** Tab reaches the trigger; Enter opens the dialog and moves focus inside; Escape closes it and returns focus. */
export const KeyboardDismiss = meta.story({
  render: () => <Archive />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Open the archive' })

    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    const dialog = await screen.findByRole('dialog', { name: 'Vatican Secret Archives' })
    await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement))

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await waitFor(() => expect(trigger).toHaveFocus())
  }
})

/** Tab and Shift+Tab cycle through the dialog only, never reaching the page behind it. */
export const FocusTrap = meta.story({
  render: () => <Archive defaultOpen />,
  play: async ({ userEvent }) => {
    const dialog = await screen.findByRole('dialog')

    for (let press = 0; press < 6; press += 1) {
      await userEvent.tab()
      await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement))
    }
    await userEvent.tab({ shift: true })
    await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement))
  }
})

export const Open = meta.story({ render: () => <Archive defaultOpen /> })

export const Wide = meta.story({ render: () => <Archive defaultOpen size='40rem' padding={6} /> })

/** A dialog taller than the window scrolls inside its own layer; the page behind stays still. */
export const Tall = meta.story({
  render: () => <Archive defaultOpen tall />,
  globals: { viewport: { value: 'short', isRotated: false } }
})

export const Controlled = meta.story({
  render: () => {
    const [open, setOpen] = createSignal(false)

    return (
      <View gap={3}>
        <Archive open={open()} onOpenChange={setOpen} />
        <Text>The archive is {open() ? 'open' : 'closed'}.</Text>
      </View>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open the archive' }))

    await expect(canvas.getByText('The archive is open.')).toBeVisible()
  }
})
