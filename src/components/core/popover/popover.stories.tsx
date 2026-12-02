import { createSignal } from 'solid-js'
import { expect, screen, waitFor } from 'storybook/test'
import { Text } from '#/components/extra/text'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Popover } from './popover'
import type { FloatingPosition, PopoverContentProps, PopoverProps } from './popover'

const positions: FloatingPosition[] = [
  'top',
  'top-start',
  'top-end',
  'bottom',
  'bottom-start',
  'bottom-end',
  'start',
  'start-top',
  'start-bottom',
  'end',
  'end-top',
  'end-bottom'
]

function Archive(
  props: Pick<PopoverProps, 'position' | 'modal' | 'defaultOpen' | 'open' | 'onOpenChange'> &
    Pick<PopoverContentProps, 'padding' | 'width' | 'elevation' | 'borderRadius'>
) {
  return (
    <View align='center' justify='center' minHeight={90}>
      <Popover
        position={props.position}
        modal={props.modal}
        defaultOpen={props.defaultOpen}
        open={props.open}
        onOpenChange={props.onOpenChange}
      >
        <Popover.Trigger variant='outline'>Vatican Secret Archives</Popover.Trigger>
        <Popover.Content
          padding={props.padding}
          width={props.width}
          elevation={props.elevation}
          borderRadius={props.borderRadius}
        >
          <View gap={3}>
            <View direction='row' align='start' justify='space-between' gap={3}>
              <Popover.Title>Diagramma</Popover.Title>
              <Popover.CloseButton />
            </View>
            <Popover.Description>
              Robert Langdon follows Galileo's clue to the Path of Illumination.
            </Popover.Description>
          </View>
        </Popover.Content>
      </Popover>
    </View>
  )
}

const meta = preview.meta({
  title: 'Core Components/Popover',
  component: Archive,
  tags: ['autodocs', 'unstable'],
  /** An open popover is modal, so the docs page shows each story in its own frame. */
  parameters: { docs: { story: { inline: false, iframeHeight: '420px' } } },
  argTypes: {
    position: { control: 'select', options: positions },
    elevation: { control: 'inline-radio', options: ['raised', 'overlay'] },
    borderRadius: { control: 'inline-radio', options: ['medium', 'large'] },
    onOpenChange: { control: false }
  }
})

/** Every visual prop is a control; the panel scales up from its trigger and stops moving under reduced motion. */
export const Playground = meta.story({
  args: { position: 'bottom', padding: 4, elevation: 'overlay', borderRadius: 'medium' },
  parameters: {
    controls: {
      disable: false,
      include: ['position', 'padding', 'width', 'elevation', 'borderRadius', 'modal']
    }
  },
  render: (args) => (
    <Archive
      position={args.position}
      padding={args.padding}
      elevation={args.elevation}
      borderRadius={args.borderRadius}
      modal={args.modal}
    />
  )
})

/** The trigger opens the panel, focus moves into it, and Escape closes it and returns focus to the trigger. */
export const KeyboardDismiss = meta.story({
  render: () => <Archive />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Vatican Secret Archives' })

    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    const dialog = await screen.findByRole('dialog', { name: 'Diagramma' })
    await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement))

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await waitFor(() => expect(trigger).toHaveFocus())
  }
})

/** `position` is the side the panel opens on, in Reshaped's names (`start` and `end` are the left and right in a left-to-right page). */
export const Positioned = meta.story({
  render: () => <Archive position='top' defaultOpen />,
  play: async ({ canvas }) => {
    const dialog = await screen.findByRole('dialog')
    const trigger = canvas.getByRole('button', { name: 'Vatican Secret Archives', hidden: true })

    await expect(dialog.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      trigger.getBoundingClientRect().top
    )
  }
})

export const Raised = meta.story({ render: () => <Archive elevation='raised' defaultOpen /> })

export const Wide = meta.story({ render: () => <Archive width='20rem' padding={6} defaultOpen /> })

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
    await userEvent.click(canvas.getByRole('button', { name: 'Vatican Secret Archives' }))

    await expect(canvas.getByText('The archive is open.')).toBeVisible()
  }
})
