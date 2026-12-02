import { createSignal } from 'solid-js'
import { expect, fn } from 'storybook/test'
import IconChevronDown from '~icons/keyline-icons/chevron-down'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Collapsible } from './collapsible'
import type { CollapsibleProps } from './collapsible'

const meta = preview.meta({
  title: 'Core Components/Collapsible',
  component: Collapsible,
  tags: ['autodocs'],
  argTypes: { onOpenChange: { control: false } }
})

function Vault(props: CollapsibleProps) {
  return (
    <Collapsible {...props}>
      <Collapsible.Trigger variant='outline' endIcon={IconChevronDown}>
        Gringotts vault 713
      </Collapsible.Trigger>
      <Collapsible.Content>
        <View paddingTop={3}>A dragon guards the lowest vaults, and Griphook holds the key.</View>
      </Collapsible.Content>
    </Collapsible>
  )
}

/** Every state prop is a control; the content slides open and shut and stops moving under reduced motion. */
export const Playground = meta.story({
  args: { defaultOpen: false, disabled: false },
  parameters: { controls: { disable: false, include: ['defaultOpen', 'disabled'] } },
  render: (args) => <Vault {...args} />
})

export const Open = meta.story({
  render: () => <Vault defaultOpen />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Gringotts vault 713' })).toHaveAttribute(
      'aria-expanded',
      'true'
    )
  }
})

export const Disabled = meta.story({
  render: () => <Vault disabled />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Gringotts vault 713' })).toBeDisabled()
  }
})

/** Tab reaches the trigger; Space and Enter open and close the content. */
export const KeyboardToggle = meta.story({
  args: { onOpenChange: fn() },
  render: (args) => <Vault onOpenChange={args.onOpenChange} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Gringotts vault 713' })

    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.getByText(/A dragon guards/)).toBeInTheDocument()

    await userEvent.keyboard('{Enter}')
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false)
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  }
})

export const Controlled = meta.story({
  render: () => {
    const [open, setOpen] = createSignal(false)

    return (
      <View gap={3}>
        <Vault open={open()} onOpenChange={setOpen} />
        <span>The vault is {open() ? 'open' : 'closed'}.</span>
      </View>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Gringotts vault 713' }))

    await expect(canvas.getByText('The vault is open.')).toBeVisible()
  }
})
