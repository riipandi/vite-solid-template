import { Show } from 'solid-js'
import { expect, screen, waitFor } from 'storybook/test'
import IconPlus from '~icons/keyline-icons/plus'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Button } from '../button'
import type { FloatingPosition } from '../popover'
import { Tooltip } from './tooltip'
import type { TooltipProps } from './tooltip'

const positions: FloatingPosition[] = ['top', 'bottom', 'start', 'end', 'top-start', 'bottom-end']

const meta = preview.meta({
  title: 'Core Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  argTypes: {
    position: { control: 'select', options: positions },
    onOpenChange: { control: false }
  }
})

function Vault(props: Pick<TooltipProps, 'position' | 'defaultOpen'> & { text?: string }) {
  return (
    <View align='center' justify='center' minHeight={40}>
      <Tooltip position={props.position} defaultOpen={props.defaultOpen}>
        <Tooltip.Trigger as={Button} variant='outline'>
          Gringotts
        </Tooltip.Trigger>
        <Tooltip.Content>{props.text ?? 'Vault 713 holds the Philosopher’s Stone'}</Tooltip.Content>
      </Tooltip>
    </View>
  )
}

/**
 * Hover or focus the trigger; the bubble opens after 600 ms of hover and at once on
 * keyboard focus. Kobalte reads `position` once, so a change remounts the tooltip.
 */
export const Playground = meta.story({
  args: { position: 'bottom' },
  parameters: { controls: { disable: false, include: ['position'] } },
  render: (args) => (
    <Show when={args.position} keyed>
      {(position) => <Vault position={position} />}
    </Show>
  )
})

/** The bubble is drawn in the other colour mode, so it reads on a light and a dark page alike. */
export const Open = meta.story({
  render: () => <Vault defaultOpen />,
  play: async () => {
    await expect(await screen.findByRole('tooltip')).toHaveTextContent('Vault 713')
  }
})

export const Positions = meta.story({
  render: () => (
    <View gap={10} paddingBlock={10}>
      <Vault position='top' defaultOpen text='Above the trigger' />
      <Vault position='bottom-end' defaultOpen text='Below, aligned to the end' />
    </View>
  )
})

export const LongText = meta.story({
  render: () => (
    <Vault
      defaultOpen
      text='Hermione Granger has read every book in the Hogwarts library, and the Restricted Section too.'
    />
  )
})

/** Tab opens it at once and Escape closes it; the trigger keeps focus. */
export const KeyboardFocus = meta.story({
  render: () => <Vault />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Gringotts' })

    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    const bubble = await screen.findByRole('tooltip')
    await waitFor(() => expect(bubble).toBeVisible())
    await expect(trigger).toHaveAccessibleDescription(/Vault 713/)

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull())
    await expect(trigger).toHaveFocus()
  }
})

/** An icon button has no visible name, so its tooltip is the label sighted users see. */
export const IconButton = meta.story({
  render: () => (
    <View align='center' justify='center' minHeight={40}>
      <Tooltip defaultOpen>
        <Tooltip.Trigger as={Button} variant='outline' icon={IconPlus} aria-label='Add a spell' />
        <Tooltip.Content>Add a spell</Tooltip.Content>
      </Tooltip>
    </View>
  )
})
