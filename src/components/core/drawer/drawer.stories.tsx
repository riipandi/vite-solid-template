import { expect, screen, waitFor } from 'storybook/test'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Button } from '../button'
import { Drawer } from './drawer'
import type { DrawerContentProps, DrawerPosition, DrawerProps } from './drawer'

const positions: DrawerPosition[] = ['end', 'start', 'top', 'bottom']

function Library(
  props: Pick<
    DrawerProps,
    'position' | 'modal' | 'defaultOpen' | 'snapPoints' | 'defaultSnapPoint'
  > &
    Pick<DrawerContentProps, 'size' | 'padding'>
) {
  return (
    <Drawer
      position={props.position}
      modal={props.modal}
      defaultOpen={props.defaultOpen}
      snapPoints={props.snapPoints}
      defaultSnapPoint={props.defaultSnapPoint}
    >
      <Drawer.Trigger>Open the library</Drawer.Trigger>
      <Drawer.Content size={props.size} padding={props.padding}>
        <View gap={4}>
          <View direction='row' align='start' justify='space-between' gap={3}>
            <Drawer.Title>Hogwarts library</Drawer.Title>
            <Drawer.CloseButton />
          </View>
          <Drawer.Description>
            Hermione Granger returns The Standard Book of Spells before Madam Pince notices.
          </Drawer.Description>
          <View direction='row' justify='end' gap={2}>
            <Button color='primary'>Borrow a book</Button>
          </View>
        </View>
      </Drawer.Content>
    </Drawer>
  )
}

const meta = preview.meta({
  title: 'Core Components/Drawer',
  component: Library,
  tags: ['autodocs'],
  /** An open drawer is modal, so the docs page shows each story in its own frame. */
  parameters: { docs: { story: { inline: false, iframeHeight: '480px' } } },
  argTypes: { position: { control: 'inline-radio', options: positions } }
})

/** The panel slides in from its edge and slides out again on close; a drag toward the edge closes it too. */
export const Playground = meta.story({
  args: { position: 'end', padding: 4 },
  parameters: { controls: { disable: false, include: ['position', 'size', 'padding', 'modal'] } },
  render: (args) => (
    <Library position={args.position} size={args.size} padding={args.padding} modal={args.modal} />
  )
})

/** Tab reaches the trigger; Enter opens the drawer and moves focus inside; Escape closes it and returns focus. */
export const KeyboardDismiss = meta.story({
  render: () => <Library />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Open the library' })

    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    const dialog = await screen.findByRole('dialog', { name: 'Hogwarts library' })
    await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement))

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull(), { timeout: 3000 })
    await waitFor(() => expect(trigger).toHaveFocus())
  }
})

export const Start = meta.story({ render: () => <Library position='start' defaultOpen /> })

export const Top = meta.story({ render: () => <Library position='top' defaultOpen /> })

/** A bottom drawer spans the width and takes the height of its content. */
export const Bottom = meta.story({ render: () => <Library position='bottom' defaultOpen /> })

export const End = meta.story({
  render: () => <Library defaultOpen size='20rem' />,
  play: async () => {
    const dialog = await screen.findByRole('dialog')

    await waitFor(() => expect(dialog.getBoundingClientRect().width).toBe(320))
  }
})

/** Kobalte's snap points: the bottom drawer opens to 40% and can be dragged up to full height. */
export const SnapPoints = meta.story({
  render: () => (
    <Library
      position='bottom'
      size='20rem'
      snapPoints={[0, 0.4, 1]}
      defaultSnapPoint={0.4}
      defaultOpen
    />
  )
})
