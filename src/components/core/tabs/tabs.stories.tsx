import { createSignal, For } from 'solid-js'
import { expect, fn } from 'storybook/test'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Tabs } from './tabs'
import type { TabsProps, TabsSize, TabsVariant } from './tabs'

const variants: TabsVariant[] = ['bordered', 'borderless', 'pills', 'pills-raised']
const sizes: TabsSize[] = ['small', 'medium', 'large']

const houses = [
  ['gryffindor', 'Gryffindor', 'Courage, nerve, and chivalry.'],
  ['hufflepuff', 'Hufflepuff', 'Hard work, loyalty, and patience.'],
  ['ravenclaw', 'Ravenclaw', 'Wit, learning, and wisdom.']
] as const

const meta = preview.meta({
  title: 'Core Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  /** Kobalte's tab selection reports EFFECT_RELAY_TEAR when the selected tab changes. */
  parameters: { consoleErrors: 'off' },
  argTypes: {
    variant: { control: 'inline-radio', options: variants },
    size: { control: 'inline-radio', options: sizes },
    direction: { control: 'inline-radio', options: ['row', 'column'] },
    itemWidth: { control: 'inline-radio', options: [undefined, 'equal'] },
    activationMode: { control: 'inline-radio', options: ['automatic', 'manual'] },
    onChange: { control: false }
  }
})

function Houses(props: Partial<TabsProps>) {
  return (
    <Tabs defaultValue='gryffindor' {...props}>
      <Tabs.List aria-label='Hogwarts houses'>
        <For each={houses}>
          {([value, title]) => <Tabs.Trigger value={value}>{title}</Tabs.Trigger>}
        </For>
      </Tabs.List>
      <For each={houses}>
        {([value, , text]) => <Tabs.Content value={value}>{text}</Tabs.Content>}
      </For>
    </Tabs>
  )
}

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { variant: 'bordered', size: 'medium', direction: 'row' },
  parameters: {
    controls: {
      disable: false,
      include: ['variant', 'size', 'direction', 'itemWidth', 'activationMode']
    }
  },
  render: (args) => <Houses {...args} />
})

export const Variants = meta.story({
  render: () => (
    <View gap={6}>
      <For each={variants}>{(variant) => <Houses variant={variant} />}</For>
    </View>
  )
})

export const Sizes = meta.story({
  render: () => (
    <View gap={6}>
      <For each={sizes}>{(size) => <Houses variant='pills' size={size} />}</For>
    </View>
  )
})

/** `direction='column'` stacks the triggers; the up and down arrows move between them. */
export const Direction = meta.story({
  render: () => (
    <View direction='row' gap={6}>
      <Houses direction='column' variant='bordered' />
      <Houses direction='column' variant='pills-raised' />
    </View>
  )
})

/** `itemWidth='equal'` stretches the triggers over the width of the list. */
export const EqualWidth = meta.story({
  render: () => (
    <View gap={6}>
      <Houses itemWidth='equal' variant='bordered' />
      <Houses itemWidth='equal' variant='pills-raised' />
    </View>
  ),
  play: async ({ canvas }) => {
    const widths = canvas
      .getAllByRole('tab')
      .map((tab) => Math.round(tab.getBoundingClientRect().width))

    await expect(new Set(widths.slice(0, 3)).size).toBe(1)
  }
})

const subjects = [
  'Charms',
  'Transfiguration',
  'Potions',
  'Defence Against the Dark Arts',
  'Herbology',
  'Astronomy',
  'History of Magic',
  'Divination',
  'Care of Magical Creatures',
  'Arithmancy'
]

/**
 * A list wider than its container scrolls sideways inside itself under a thin
 * scrollbar; the page does not. The arrow keys scroll the focused tab into view
 * and the indicator follows it.
 */
export const Overflowing = meta.story({
  render: () => (
    <View gap={6}>
      <For each={['bordered', 'pills-raised'] as const}>
        {(variant) => (
          <Tabs defaultValue='Charms' variant={variant}>
            <Tabs.List aria-label={`Subjects, ${variant}`}>
              <For each={subjects}>
                {(name) => <Tabs.Trigger value={name}>{name}</Tabs.Trigger>}
              </For>
            </Tabs.List>
            <For each={subjects}>{(name) => <Tabs.Content value={name}>{name}</Tabs.Content>}</For>
          </Tabs>
        )}
      </For>
    </View>
  ),
  play: async ({ canvas, userEvent }) => {
    const [list] = canvas.getAllByRole('tablist')
    const last = canvas.getAllByRole('tab', { name: 'Arithmancy' })[0]!

    await expect(list!.scrollWidth).toBeGreaterThan(list!.clientWidth)
    await userEvent.tab()
    await userEvent.keyboard('{End}')
    await expect(last).toHaveFocus()
    await expect(list!.scrollLeft).toBeGreaterThan(0)
    await expect(last.getBoundingClientRect().right).toBeLessThanOrEqual(
      list!.getBoundingClientRect().right + 1
    )
  }
})

export const Disabled = meta.story({
  render: () => (
    <Tabs defaultValue='a'>
      <Tabs.List aria-label='Wands'>
        <Tabs.Trigger value='a'>Holly</Tabs.Trigger>
        <Tabs.Trigger value='b' disabled>
          Elder
        </Tabs.Trigger>
        <Tabs.Trigger value='c'>Yew</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value='a'>Eleven inches, with a phoenix feather.</Tabs.Content>
      <Tabs.Content value='b'>The Deathstick.</Tabs.Content>
      <Tabs.Content value='c'>Thirteen and a half inches, with a Thestral hair.</Tabs.Content>
    </Tabs>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('tab', { name: 'Elder' })).toBeDisabled()
  }
})

/** Tab reaches the selected tab; the arrow keys move and select, Home and End jump to the ends. */
export const KeyboardNavigation = meta.story({
  args: { onChange: fn() },
  render: (args) => <Houses onChange={args.onChange} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('tab', { name: 'Gryffindor' })).toHaveFocus()

    await userEvent.keyboard('{ArrowRight}')
    await expect(args.onChange).toHaveBeenLastCalledWith('hufflepuff')
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent(/Hard work/)

    await userEvent.keyboard('{End}')
    await expect(canvas.getByRole('tab', { name: 'Ravenclaw' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    await userEvent.keyboard('{Home}')
    await expect(canvas.getByRole('tab', { name: 'Gryffindor' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
  }
})

/** In manual mode the arrows only move focus; Enter or Space selects. */
export const ManualActivation = meta.story({
  render: () => <Houses activationMode='manual' />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('tab', { name: 'Hufflepuff' })).toHaveFocus()
    await expect(canvas.getByRole('tab', { name: 'Gryffindor' })).toHaveAttribute(
      'aria-selected',
      'true'
    )

    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('tab', { name: 'Hufflepuff' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
  }
})

export const Controlled = meta.story({
  render: () => {
    const [value, setValue] = createSignal('gryffindor')

    return (
      <View gap={3}>
        <Houses value={value()} onChange={setValue} />
        <span>Chosen: {value()}</span>
      </View>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: 'Ravenclaw' }))

    await expect(canvas.getByText('Chosen: ravenclaw')).toBeVisible()
  }
})
