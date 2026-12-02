import { expect, fn } from 'storybook/test'
import { Button } from '#/components/core/button'
import { Text } from '#/components/extra/text'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Card } from './card'

const meta = preview.meta({
  title: 'Core Components/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    padding: { control: 'number' },
    borderRadius: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    onClick: { control: false }
  }
})

function Body() {
  return (
    <View gap={1}>
      <Text variant='label.medium'>Marauder's Map</Text>
      <Text variant='paragraph.small' color='neutralFaded'>
        I solemnly swear that I am up to no good.
      </Text>
    </View>
  )
}

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { padding: 4, raised: false, selected: false, borderRadius: 'large' },
  parameters: {
    controls: {
      disable: false,
      include: ['padding', 'raised', 'selected', 'borderRadius', 'href']
    }
  },
  render: (args) => (
    <Card {...args}>
      <Body />
    </Card>
  )
})

/** The title names the card and the description describes it, for assistive technology. */
export const WithParts = meta.story({
  render: () => (
    <Card role='region' gap={3}>
      <Card.Header>
        <Card.Title>Gringotts vault 713</Card.Title>
        <Card.Description>Guarded by a dragon.</Card.Description>
        <Card.HeaderAction>
          <Button size='small' variant='ghost' aria-label='Open the vault'>
            Open
          </Button>
        </Card.HeaderAction>
      </Card.Header>
      <Text variant='paragraph.small'>Last visited by Harry Potter.</Text>
      <Card.Footer>
        <Button size='small'>Visit</Button>
        <Button size='small' variant='outline'>
          Seal
        </Button>
      </Card.Footer>
    </Card>
  ),
  play: async ({ canvas }) => {
    const card = canvas.getByRole('region', { name: 'Gringotts vault 713' })

    await expect(card).toHaveAccessibleDescription('Guarded by a dragon.')
  }
})

export const Elevation = meta.story({
  render: () => (
    <View gap={4}>
      <Card>
        <Body />
      </Card>
      <Card raised>
        <Body />
      </Card>
    </View>
  )
})

export const Padding = meta.story({
  render: () => (
    <View gap={4}>
      <Card padding={2}>
        <Body />
      </Card>
      <Card padding={8}>
        <Body />
      </Card>
    </View>
  )
})

export const BorderRadius = meta.story({
  render: () => (
    <View gap={4}>
      <Card borderRadius='small'>
        <Body />
      </Card>
      <Card borderRadius='medium'>
        <Body />
      </Card>
      <Card borderRadius='large'>
        <Body />
      </Card>
    </View>
  )
})

export const Selected = meta.story({
  render: () => (
    <View gap={4}>
      <Card selected onClick={() => {}}>
        <Body />
      </Card>
      <Card onClick={() => {}}>
        <Body />
      </Card>
    </View>
  )
})

/** `direction`, `gap`, `align`, and `justify` lay the content out like a View. */
export const Layout = meta.story({
  render: () => (
    <Card direction='row' gap={3} align='center' justify='space-between'>
      <Text variant='label.medium'>Gringotts vault 713</Text>
      <Text variant='paragraph.small' color='neutralFaded'>
        Sealed
      </Text>
    </Card>
  )
})

export const AsButton = meta.story({
  args: { onClick: fn() },
  render: (args) => (
    <Card onClick={args.onClick}>
      <Body />
    </Card>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'))

    await expect(args.onClick).toHaveBeenCalledTimes(1)
  }
})

export const AsLink = meta.story({
  render: () => (
    <Card href='https://hogwarts.test/great-hall'>
      <Body />
    </Card>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link')).toHaveAttribute(
      'href',
      'https://hogwarts.test/great-hall'
    )
  }
})

/** Tab reaches an actionable card and the focus ring appears. */
export const KeyboardFocus = meta.story({
  render: () => (
    <Card onClick={() => {}}>
      <Body />
    </Card>
  ),
  play: async ({ canvas, userEvent }) => {
    const card = canvas.getByRole('button')

    await userEvent.tab()

    await expect(card).toHaveFocus()
    await expect(getComputedStyle(card).outlineStyle).toBe('solid')
  }
})
