import { createSignal } from 'solid-js'
import { expect, screen, waitFor } from 'storybook/test'
import IconBook from '~icons/keyline-icons/book'
import { Text } from '#/components/extra/text'
import preview from '../../../../.storybook/preview.tsx'
import type { MenuSize } from '../dropdown-menu'
import { ContextMenu } from './context-menu'

function Chamber(props: { size?: MenuSize; onSelect?: () => void }) {
  const [map, setMap] = createSignal(false)

  return (
    <ContextMenu size={props.size}>
      <ContextMenu.Trigger
        aria-label='The Chamber of Secrets'
        style={{
          display: 'flex',
          'align-items': 'center',
          'justify-content': 'center',
          'min-height': '12rem',
          border: '1px dashed currentColor',
          padding: '1rem',
          'text-align': 'center'
        }}
      >
        <Text>Right-click the Chamber of Secrets</Text>
      </ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Item icon={IconBook} onSelect={props.onSelect}>
          Speak Parseltongue
        </ContextMenu.Item>
        <ContextMenu.Item disabled>Wake the basilisk</ContextMenu.Item>
        <ContextMenu.Item color='critical'>Seal the entrance</ContextMenu.Item>
        <ContextMenu.Separator />
        <ContextMenu.CheckboxItem checked={map()} onChange={setMap}>
          Show the Marauder's Map
        </ContextMenu.CheckboxItem>
        <ContextMenu.Sub>
          <ContextMenu.SubTrigger>Students</ContextMenu.SubTrigger>
          <ContextMenu.SubContent>
            <ContextMenu.Item>Harry Potter</ContextMenu.Item>
            <ContextMenu.Item>Hermione Granger</ContextMenu.Item>
          </ContextMenu.SubContent>
        </ContextMenu.Sub>
      </ContextMenu.Content>
    </ContextMenu>
  )
}

const meta = preview.meta({
  title: 'Core Components/ContextMenu',
  component: Chamber,
  tags: ['autodocs', 'unstable'],
  /** An open menu is modal, so the docs page shows each story in its own frame. */
  parameters: { docs: { story: { inline: false, iframeHeight: '420px' } } },
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] satisfies MenuSize[] },
    onSelect: { control: false }
  }
})

/** A right click, or a long press on a touch screen, opens the menu at the pointer; its rows are the dropdown menu's. */
export const Playground = meta.story({
  args: { size: 'medium' },
  parameters: { controls: { disable: false, include: ['size'] } },
  render: (args) => <Chamber size={args.size} />
})

/** The arrows move through the rows, Enter picks, and Escape closes the menu. */
export const KeyboardPath = meta.story({
  render: () => <Chamber />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.pointer({
      keys: '[MouseRight]',
      target: canvas.getByLabelText('The Chamber of Secrets')
    })
    await screen.findByRole('menu')
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: 'Speak Parseltongue' })).toHaveFocus()
    )
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: 'Seal the entrance' })).toHaveFocus()
    )

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  }
})

/** ArrowRight opens a sub-menu and ArrowLeft closes only it. */
export const SubMenu = meta.story({
  render: () => <Chamber />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.pointer({
      keys: '[MouseRight]',
      target: canvas.getByLabelText('The Chamber of Secrets')
    })
    await screen.findByRole('menu')
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: 'Speak Parseltongue' })).toHaveFocus()
    )
    await userEvent.keyboard('{End}')
    const students = await screen.findByRole('menuitem', { name: 'Students' })
    await waitFor(() => expect(students).toHaveFocus())

    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: 'Harry Potter' })).toHaveFocus()
    )
    await userEvent.keyboard('{ArrowLeft}')
    await waitFor(() => expect(screen.getAllByRole('menu')).toHaveLength(1))
  }
})
