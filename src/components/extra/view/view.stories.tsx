import { For } from 'solid-js'
import { expect } from 'storybook/test'
import { colors, shadow } from '#/styles/colors.css.ts'
import preview from '../../../../.storybook/preview.tsx'
import { Text } from '../text'
import { View } from './view'

const fills = [...Object.keys(colors.background), 'brand', 'white', 'black']

const meta = preview.meta({
  title: 'Extra Components/View',
  component: View,
  tags: ['autodocs'],
  argTypes: {
    direction: {
      control: 'inline-radio',
      options: ['row', 'column', 'row-reverse', 'column-reverse']
    },
    align: { control: 'inline-radio', options: ['start', 'center', 'end', 'stretch', 'baseline'] },
    justify: { control: 'inline-radio', options: ['start', 'center', 'end', 'space-between'] },
    textAlign: { control: 'inline-radio', options: ['start', 'center', 'end'] },
    borderRadius: { control: 'inline-radio', options: ['small', 'medium', 'large', 'circular'] },
    backgroundColor: { control: 'select', options: fills },
    borderColor: { control: 'select', options: Object.keys(colors.border) },
    shadow: { control: 'select', options: Object.keys(shadow) },
    as: { control: false },
    children: { control: false }
  }
})

function Spells() {
  return (
    <>
      <Text variant='label.medium'>Expecto Patronum</Text>
      <Text variant='label.medium'>Lumos Maxima</Text>
      <Text variant='label.medium'>Alohomora</Text>
    </>
  )
}

/** Layout props make the View a flex box; a column unless `direction` says otherwise. */
export const Playground = meta.story({
  args: {
    direction: 'column',
    gap: 3,
    padding: 4,
    backgroundColor: 'elevationRaised',
    borderColor: 'neutralFaded',
    borderRadius: 'medium'
  },
  parameters: {
    controls: {
      disable: false,
      include: [
        'direction',
        'gap',
        'wrap',
        'align',
        'justify',
        'padding',
        'textAlign',
        'backgroundColor',
        'borderColor',
        'borderRadius',
        'shadow',
        'width',
        'maxWidth'
      ]
    }
  },
  render: (args) => (
    <View {...args}>
      <Spells />
    </View>
  )
})

export const Row = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <Spells />
    </View>
  )
})

export const Column = meta.story({
  render: () => (
    <View direction='column' gap={2}>
      <Spells />
    </View>
  )
})

/** Row directions wrap by default; column directions do not. */
export const Wrapping = meta.story({
  render: () => (
    <View direction='row' gap={2} maxWidth={40}>
      <For
        each={['Hogwarts', 'Gringotts', 'Diagon Alley', 'Hogsmeade', 'Azkaban', 'Godric Hollow']}
      >
        {(place) => (
          <View
            backgroundColor='neutralFaded'
            borderRadius='small'
            paddingInline={3}
            paddingBlock={1}
          >
            <Text variant='label.small'>{place}</Text>
          </View>
        )}
      </For>
    </View>
  )
})

/** Direction, gap, and padding take a value per viewport. */
export const Responsive = meta.story({
  render: () => (
    <View
      direction={{ small: 'column', large: 'row' }}
      gap={{ small: 2, large: 6 }}
      padding={{ small: 2, large: 4 }}
    >
      <Spells />
    </View>
  )
})

/** Background, border, radius, and shadow come from tokens; a solid fill sets its own text colour. */
export const Surfaces = meta.story({
  render: () => (
    <View direction='row' gap={4}>
      <View backgroundColor='primary' borderRadius='medium' padding={4}>
        <Text variant='label.medium'>Primary</Text>
      </View>
      <View backgroundColor='elevationRaised' shadow='raised' borderRadius='large' padding={4}>
        <Text variant='label.medium'>Raised</Text>
      </View>
      <View borderColor='neutral' borderRadius='medium' padding={4}>
        <Text variant='label.medium'>Outlined</Text>
      </View>
    </View>
  )
})

/** `as` picks the element; its own props stay typed and native attributes pass through. */
export const AsSection = meta.story({
  render: () => (
    <View as='section' aria-label='Marauder crew' gap={2} padding={4} borderColor='neutralFaded'>
      <Text variant='label.medium'>Moony, Wormtail, Padfoot, Prongs</Text>
    </View>
  ),
  play: async ({ canvas }) => {
    const region = canvas.getByRole('region', { name: 'Marauder crew' })
    await expect(region.tagName).toBe('SECTION')
  }
})
