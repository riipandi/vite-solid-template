import { For } from 'solid-js'
import { expect } from 'storybook/test'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Skeleton } from './skeleton'

const radii = ['small', 'medium', 'large', 'circular'] as const

const meta = preview.meta({
  title: 'Core Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  args: { 'aria-label': 'Loading the Dan Brown shelf' },
  argTypes: {
    borderRadius: { control: 'inline-radio', options: radii },
    width: { control: 'text' },
    height: { control: 'text' }
  }
})

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { width: 40, height: 10, borderRadius: 'small' },
  parameters: { controls: { disable: false, include: ['width', 'height', 'borderRadius'] } }
})

export const BorderRadius = meta.story({
  render: () => (
    <View direction='row' gap={3}>
      <For each={radii}>
        {(radius) => (
          <Skeleton
            aria-label={`Loading ${radius} corner`}
            width={16}
            height={16}
            borderRadius={radius}
          />
        )}
      </For>
    </View>
  )
})

export const Sizes = meta.story({
  render: () => (
    <View gap={3}>
      <Skeleton aria-label='Loading a title' width='60%' height={6} />
      <Skeleton aria-label='Loading a paragraph' height={4} />
      <Skeleton aria-label='Loading a short paragraph' width='80%' height={4} />
    </View>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('group')).toHaveLength(3)
  }
})

/** A card placeholder: a round avatar next to two lines of text. */
export const Composed = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <Skeleton aria-label='Loading the avatar' width={12} height={12} borderRadius='circular' />
      <View gap={2} width='12rem'>
        <Skeleton aria-label='Loading the name' height={4} />
        <Skeleton aria-label='Loading the house' width='70%' height={4} />
      </View>
    </View>
  )
})
