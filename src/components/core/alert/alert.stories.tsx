import { For } from 'solid-js'
import { expect } from 'storybook/test'
import IconCheck from '~icons/keyline-icons/check'
import { Button } from '#/components/core/button'
import { Link } from '#/components/core/link'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Alert } from './alert'
import type { AlertColor } from './alert'

const colors: AlertColor[] = ['neutral', 'primary', 'critical', 'warning', 'positive']

const meta = preview.meta({
  title: 'Core Components/Alert',
  component: Alert,
  tags: ['autodocs'],
  args: { title: 'Vault 713', children: 'The goblins have moved the Philosopher’s Stone.' },
  argTypes: {
    color: { control: 'select', options: colors },
    icon: { control: false },
    actionsSlot: { control: false },
    bleed: { control: 'number' }
  }
})

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { color: 'neutral', icon: IconCheck },
  parameters: {
    controls: { disable: false, include: ['title', 'children', 'color', 'inline', 'bleed'] }
  }
})

export const Colors = meta.story({
  render: () => (
    <View gap={3}>
      <For each={colors}>
        {(color) => (
          <Alert color={color} icon={IconCheck} title={color}>
            The cryptex opened on the fifth try.
          </Alert>
        )}
      </For>
    </View>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('status')).toHaveLength(4)
    await expect(canvas.getAllByRole('alert')).toHaveLength(1)
  }
})

export const WithActions = meta.story({
  render: () => (
    <Alert
      color='warning'
      icon={IconCheck}
      title='Detention'
      actionsSlot={
        <>
          <Button size='small' variant='outline'>
            Appeal
          </Button>
          <Link href='https://hogwarts.test/rules'>Read the rules</Link>
        </>
      }
    >
      Professor McGonagall has assigned you to detention.
    </Alert>
  )
})

/** Inline puts the title and message in one line and the actions to its right. */
export const Inline = meta.story({
  render: () => (
    <Alert
      inline
      color='primary'
      title='New clue'
      actionsSlot={<Link href='https://louvre.test/clue'>Open</Link>}
    >
      Sophie Neveu found a key.
    </Alert>
  )
})

export const TitleOnly = meta.story({
  render: () => <Alert color='positive' icon={IconCheck} title='Spell cast' />
})

/** Bleed pulls the alert out of its container's padding and drops the rounding. */
export const Bleed = meta.story({
  render: () => (
    <View padding={4} borderColor='neutral' borderRadius='medium'>
      <Alert bleed={4} color='critical' title='Azkaban'>
        Escape detected.
      </Alert>
    </View>
  )
})
