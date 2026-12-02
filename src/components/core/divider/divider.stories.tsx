import { For } from 'solid-js'
import { expect } from 'storybook/test'
import { Text } from '#/components/extra/text'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Divider } from './divider'
import type { DividerContentPosition } from './divider'

const positions: DividerContentPosition[] = ['start', 'center', 'end']

const meta = preview.meta({
  title: 'Core Components/Divider',
  component: Divider,
  tags: ['autodocs'],
  argTypes: {
    color: { control: 'inline-radio', options: ['neutralFaded', 'neutral'] },
    contentPosition: { control: 'inline-radio', options: positions },
    inset: { control: 'number' }
  }
})

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { children: 'The Priory of Sion' },
  parameters: {
    controls: {
      disable: false,
      include: ['children', 'color', 'contentPosition', 'inset', 'blank', 'vertical']
    }
  },
  render: (args) => (
    <View height={20}>
      <Divider {...args} />
    </View>
  )
})

export const Plain = meta.story({
  render: () => (
    <View gap={3}>
      <Text>Robert Langdon</Text>
      <Divider />
      <Text>Sophie Neveu</Text>
    </View>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('separator')).not.toHaveAttribute('aria-orientation')
  }
})

export const WithLabel = meta.story({
  render: () => (
    <View gap={4}>
      <For each={positions}>
        {(position) => <Divider contentPosition={position}>{position}</Divider>}
      </For>
    </View>
  )
})

export const Colors = meta.story({
  render: () => (
    <View gap={4}>
      <Divider>neutralFaded</Divider>
      <Divider color='neutral'>neutral</Divider>
    </View>
  )
})

export const Inset = meta.story({
  render: () => (
    <View gap={4}>
      <Divider>No inset</Divider>
      <Divider inset={8}>Inset by 8 units</Divider>
    </View>
  )
})

/** A vertical divider fills the height of its row; its label is not shown. */
export const Vertical = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center' height={10}>
      <Text>Harry</Text>
      <Divider vertical />
      <Text>Hermione</Text>
      <Divider vertical color='neutral' />
      <Text>Ron</Text>
    </View>
  ),
  play: async ({ canvas }) => {
    for (const separator of canvas.getAllByRole('separator')) {
      await expect(separator).toHaveAttribute('aria-orientation', 'vertical')
    }
  }
})

/** A blank divider takes no space, so it can sit on the edge of a bordered box. */
export const Blank = meta.story({
  render: () => (
    <View gap={0} borderColor='neutral' borderRadius='medium'>
      <View padding={3}>
        <Text>Gringotts, vault 713</Text>
      </View>
      <Divider blank />
      <View padding={3}>
        <Text>Gringotts, vault 687</Text>
      </View>
    </View>
  )
})
