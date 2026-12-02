import { createSignal, Show } from 'solid-js'
import { expect, screen, waitFor } from 'storybook/test'
import IconBook from '~icons/keyline-icons/book'
import IconPlus from '~icons/keyline-icons/plus'
import { Text } from '#/components/extra/text'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { DropdownMenu } from './dropdown-menu'
import type { DropdownMenuProps, MenuSize } from './dropdown-menu'

const positions = [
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
] as const

function Louvre(
  props: Pick<DropdownMenuProps, 'size' | 'position' | 'defaultOpen' | 'open' | 'onOpenChange'>
) {
  const [vault, setVault] = createSignal(true)
  const [house, setHouse] = createSignal('gryffindor')

  return (
    <View align='center' justify='center' minHeight={90}>
      <DropdownMenu
        size={props.size}
        position={props.position}
        defaultOpen={props.defaultOpen}
        open={props.open}
        onOpenChange={props.onOpenChange}
      >
        <DropdownMenu.Trigger variant='outline'>Open the Louvre</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item icon={IconBook} endSlot='Ctrl K'>
            Read the Da Vinci Code
          </DropdownMenu.Item>
          <DropdownMenu.Item icon={IconPlus}>Follow the Rose Line</DropdownMenu.Item>
          <DropdownMenu.Item disabled>Open the cryptex</DropdownMenu.Item>
          <DropdownMenu.Item color='critical'>Burn the diary</DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.CheckboxItem checked={vault()} onChange={setVault}>
            Show the vault
          </DropdownMenu.CheckboxItem>
          <DropdownMenu.Group>
            <DropdownMenu.GroupLabel>Houses</DropdownMenu.GroupLabel>
            <DropdownMenu.RadioGroup value={house()} onChange={setHouse}>
              <DropdownMenu.RadioItem value='gryffindor'>Gryffindor</DropdownMenu.RadioItem>
              <DropdownMenu.RadioItem value='ravenclaw'>Ravenclaw</DropdownMenu.RadioItem>
            </DropdownMenu.RadioGroup>
          </DropdownMenu.Group>
          <DropdownMenu.Sub>
            <DropdownMenu.SubTrigger>Characters</DropdownMenu.SubTrigger>
            <DropdownMenu.SubContent>
              <DropdownMenu.Item>Robert Langdon</DropdownMenu.Item>
              <DropdownMenu.Item>Sophie Neveu</DropdownMenu.Item>
              <DropdownMenu.Item>Leigh Teabing</DropdownMenu.Item>
            </DropdownMenu.SubContent>
          </DropdownMenu.Sub>
        </DropdownMenu.Content>
      </DropdownMenu>
    </View>
  )
}

const meta = preview.meta({
  title: 'Core Components/DropdownMenu',
  component: Louvre,
  tags: ['autodocs', 'unstable'],
  /** An open menu is modal, so the docs page shows each story in its own frame. */
  parameters: { docs: { story: { inline: false, iframeHeight: '460px' } } },
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] satisfies MenuSize[] },
    position: { control: 'select', options: positions },
    onOpenChange: { control: false }
  }
})

/** The menu opens below its trigger and scales up from it; the row size is a control. Kobalte reads `position` once, so a change remounts the menu. */
export const Playground = meta.story({
  args: { size: 'medium', position: 'bottom-start' },
  parameters: { controls: { disable: false, include: ['size', 'position'] } },
  render: (args) => (
    <Show when={args.position} keyed>
      {(position) => <Louvre size={args.size} position={position} />}
    </Show>
  )
})

/** ArrowDown opens it on the first row, the arrows, Home, End, and typeahead move, Enter picks, and focus returns to the trigger. */
export const KeyboardPath = meta.story({
  render: () => <Louvre />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Open the Louvre' })

    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    const first = await screen.findByRole('menuitem', { name: /Read the Da Vinci Code/ })
    await waitFor(() => expect(first).toHaveFocus())

    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: 'Follow the Rose Line' })).toHaveFocus()
    )
    await userEvent.keyboard('{End}')
    await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Characters' })).toHaveFocus())
    await userEvent.keyboard('{Home}')
    await waitFor(() => expect(first).toHaveFocus())
    await userEvent.keyboard('b')
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: 'Burn the diary' })).toHaveFocus()
    )

    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await waitFor(() => expect(trigger).toHaveFocus())
  }
})

/** Escape closes the menu and gives focus back to the trigger. */
export const EscapeReturnsFocus = meta.story({
  render: () => <Louvre />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Open the Louvre' })

    await userEvent.click(trigger)
    await screen.findByRole('menu')
    await userEvent.keyboard('{Escape}')

    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await waitFor(() => expect(trigger).toHaveFocus())
  }
})

/** ArrowRight opens a sub-menu and ArrowLeft closes only it, with focus back on its trigger. */
export const SubMenu = meta.story({
  render: () => <Louvre />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open the Louvre' }))
    await screen.findByRole('menu')
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: /Read the Da Vinci Code/ })).toHaveFocus()
    )
    await userEvent.keyboard('{End}')
    const characters = await screen.findByRole('menuitem', { name: 'Characters' })
    await waitFor(() => expect(characters).toHaveFocus())

    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: 'Robert Langdon' })).toHaveFocus()
    )
    await expect(screen.getAllByRole('menu')).toHaveLength(2)

    await userEvent.keyboard('{ArrowLeft}')
    await waitFor(() => expect(screen.getAllByRole('menu')).toHaveLength(1))
    await waitFor(() => expect(characters).toHaveFocus())
  }
})

/** Checkbox and radio rows keep the menu open and mark the choice; a critical row reads as destructive when highlighted. */
export const CheckableRows = meta.story({
  render: () => <Louvre defaultOpen />,
  play: async ({ userEvent }) => {
    const vault = await screen.findByRole('menuitemcheckbox', { name: 'Show the vault' })
    await expect(vault).toHaveAttribute('aria-checked', 'true')

    await userEvent.click(vault)
    await waitFor(() => expect(vault).toHaveAttribute('aria-checked', 'false'))
    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Ravenclaw' }))
    await waitFor(() =>
      expect(screen.getByRole('menuitemradio', { name: 'Ravenclaw' })).toHaveAttribute(
        'aria-checked',
        'true'
      )
    )
    await waitFor(() => expect(screen.getByRole('menu')).toBeVisible())
  }
})

export const Small = meta.story({ render: () => <Louvre size='small' defaultOpen /> })

export const Large = meta.story({ render: () => <Louvre size='large' defaultOpen /> })

export const Controlled = meta.story({
  render: () => {
    const [open, setOpen] = createSignal(false)

    return (
      <View gap={3}>
        <Louvre open={open()} onOpenChange={setOpen} />
        <Text>The Louvre is {open() ? 'open' : 'closed'}.</Text>
      </View>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open the Louvre' }))

    const menu = await screen.findByRole('menu')
    await waitFor(() => expect(menu).toBeVisible())
    await expect(canvas.getByText('The Louvre is open.')).toBeInTheDocument()
  }
})
