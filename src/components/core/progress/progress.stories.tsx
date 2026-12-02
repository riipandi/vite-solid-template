import { For } from 'solid-js'
import { expect } from 'storybook/test'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Progress } from './progress'
import type { ProgressColor } from './progress'

const colors: ProgressColor[] = ['primary', 'neutral', 'critical', 'warning', 'positive']

const meta = preview.meta({
  title: 'Core Components/Progress',
  component: Progress,
  tags: ['autodocs'],
  args: { value: 60, 'aria-label': 'Decoding the cryptex' },
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium'] },
    color: { control: 'select', options: [...colors, 'media'] },
    value: { control: 'number' },
    minValue: { control: 'number' },
    maxValue: { control: 'number' }
  }
})

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { size: 'medium', color: 'primary' },
  parameters: {
    controls: {
      disable: false,
      include: ['value', 'minValue', 'maxValue', 'size', 'color', 'indeterminate']
    }
  }
})

export const Colors = meta.story({
  render: () => (
    <View gap={3}>
      <For each={colors}>{(color) => <Progress aria-label={color} value={60} color={color} />}</For>
    </View>
  )
})

/** `media` sits on images and video, so it is shown on a dark backdrop. */
export const OnMedia = meta.story({
  render: () => (
    <View backgroundColor='black' borderRadius='medium' padding={4}>
      <Progress aria-label='Watching the Da Vinci trailer' value={60} color='media' />
    </View>
  )
})

export const Sizes = meta.story({
  render: () => (
    <View gap={3}>
      <Progress aria-label='small' value={60} size='small' />
      <Progress aria-label='medium' value={60} size='medium' />
    </View>
  )
})

/** The range is `minValue` to `maxValue`; 30 of 20 to 40 is half full. */
export const Range = meta.story({
  render: () => (
    <Progress aria-label='Halfway up the tower' value={30} minValue={20} maxValue={40} />
  ),
  play: async ({ canvas }) => {
    const bar = canvas.getByRole('progressbar')

    await expect(bar).toHaveAttribute('aria-valuenow', '30')
    await expect(
      bar.firstElementChild!.firstElementChild!.getBoundingClientRect().width
    ).toBeCloseTo(bar.getBoundingClientRect().width / 2, 0)
  }
})

export const Indeterminate = meta.story({
  args: { indeterminate: true, 'aria-label': 'Summoning the Patronus' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('progressbar')).not.toHaveAttribute('aria-valuenow')
  }
})
