import { For } from 'solid-js'
import { expect, waitFor } from 'storybook/test'
import IconCheck from '~icons/keyline-icons/check'
import { View } from '#/components/extra/view'
import { picture } from '#/fixtures/pictures.ts'
import preview from '../../../../.storybook/preview.tsx'
import { Avatar } from './image'
import type { AvatarColor } from './image'

const colors: AvatarColor[] = ['neutral', 'primary', 'critical', 'warning', 'positive']
const sizes = [6, 9, 12, 16, 24]
const portrait = picture('firebrick', 'goldenrod')

const meta = preview.meta({
  title: 'Core Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  args: { initials: 'SN' },
  argTypes: {
    color: { control: 'select', options: colors },
    variant: { control: 'inline-radio', options: ['solid', 'faded'] },
    size: { control: 'number' },
    icon: { control: false }
  }
})

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { size: 12, color: 'neutral', variant: 'solid' },
  parameters: {
    controls: {
      disable: false,
      include: ['src', 'alt', 'initials', 'size', 'color', 'variant', 'squared']
    }
  }
})

export const Colors = meta.story({
  render: () => (
    <View gap={3}>
      <For each={['solid', 'faded'] as const}>
        {(variant) => (
          <View direction='row' gap={3}>
            <For each={colors}>
              {(color) => (
                <Avatar
                  variant={variant}
                  color={color}
                  initials={color.slice(0, 2).toUpperCase()}
                />
              )}
            </For>
          </View>
        )}
      </For>
    </View>
  )
})

export const Sizes = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <For each={sizes}>{(size) => <Avatar size={size} initials='LT' />}</For>
    </View>
  )
})

export const Squared = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <For each={sizes}>{(size) => <Avatar squared size={size} initials='LT' />}</For>
    </View>
  )
})

export const WithIcon = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <Avatar icon={IconCheck} color='positive' variant='faded' />
      <Avatar icon={IconCheck} size={20} squared />
    </View>
  )
})

/** The initials show until the picture loads; the picture then covers them. */
export const WithImage = meta.story({
  render: () => (
    <View direction='row' gap={3}>
      <Avatar src={portrait} alt='Katherine Solomon' initials='KS' />
      <Avatar src={portrait} alt='Katherine Solomon' initials='KS' squared />
    </View>
  ),
  play: async ({ canvas }) => {
    await waitFor(() =>
      expect(canvas.getAllByRole('img', { name: 'Katherine Solomon' })).toHaveLength(2)
    )
  }
})

/** A picture that fails leaves the initials in place. */
export const BrokenImage = meta.story({
  render: () => <Avatar src='data:image/png;base64,AAAA' initials='VV' color='primary' />,
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getByText('VV')).toBeVisible())
    await expect(canvas.queryByRole('img')).toBeNull()
  }
})
