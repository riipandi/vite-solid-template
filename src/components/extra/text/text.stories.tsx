import { For } from 'solid-js'
import { expect } from 'storybook/test'
import { colors } from '#/styles/colors.css.ts'
import preview from '../../../../.storybook/preview.tsx'
import { View } from '../view'
import { Text } from './text'

const titles = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const
const sizes = ['large', 'medium', 'small', 'xsmall', 'xxsmall'] as const
const weights = ['regular', 'medium', 'semibold', 'bold', 'extrabold'] as const

const variants = [
  ...titles.map((level) => `title.${level}`),
  ...['label', 'paragraph'].flatMap((group) => sizes.map((size) => `${group}.${size}`))
]

const passage =
  'Robert Langdon followed the Rose Line beneath the Louvre, certain that the Priory of Sion had hidden the truth where only a symbologist would think to look.'

const meta = preview.meta({
  title: 'Extra Components/Text',
  component: Text,
  tags: ['autodocs'],
  args: { children: 'Hermione Granger reads in the Hogwarts library' },
  argTypes: {
    variant: { control: 'select', options: variants },
    weight: { control: 'select', options: weights },
    color: { control: 'select', options: Object.keys(colors.foreground) },
    align: { control: 'inline-radio', options: ['start', 'center', 'end'] },
    wrap: { control: 'inline-radio', options: [undefined, 'balance'] },
    as: { control: false }
  }
})

export const Playground = meta.story({
  args: { variant: 'paragraph.medium' },
  parameters: {
    controls: {
      disable: false,
      include: [
        'children',
        'variant',
        'weight',
        'color',
        'align',
        'wrap',
        'decoration',
        'maxLines',
        'numeric',
        'monospace'
      ]
    }
  }
})

/** Title styles render as headings, `h1` to `h6`, unless `as` says otherwise. */
export const Titles = meta.story({
  render: () => (
    <View gap={3}>
      <For each={titles}>
        {(level) => <Text variant={`title.${level}`}>{`Title ${level}`}</Text>}
      </For>
    </View>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('heading')).toHaveLength(titles.length)
  }
})

export const Labels = meta.story({
  render: () => (
    <View gap={2}>
      <For each={sizes}>
        {(size) => <Text variant={`label.${size}`}>{`label.${size}: Diagon Alley`}</Text>}
      </For>
    </View>
  )
})

export const Paragraphs = meta.story({
  render: () => (
    <View gap={2}>
      <For each={sizes}>
        {(size) => (
          <Text
            variant={`paragraph.${size}`}
          >{`paragraph.${size}: Platform nine and three quarters`}</Text>
        )}
      </For>
    </View>
  )
})

export const Weights = meta.story({
  render: () => (
    <View gap={2}>
      <For each={weights}>
        {(weight) => (
          <Text variant='paragraph.medium' weight={weight}>
            {`${weight}: Albus Dumbledore`}
          </Text>
        )}
      </For>
    </View>
  )
})

/** Foreground colour tokens; `disabled` is left out because it is not meant to be read. */
export const Colours = meta.story({
  render: () => (
    <View gap={2}>
      <For
        each={['neutral', 'neutralFaded', 'primary', 'critical', 'warning', 'positive'] as const}
      >
        {(color) => (
          <Text variant='label.medium' color={color}>
            {`${color}: Vittoria Vetra`}
          </Text>
        )}
      </For>
    </View>
  )
})

export const Alignment = meta.story({
  render: () => (
    <View gap={2}>
      <For each={['start', 'center', 'end'] as const}>
        {(align) => (
          <Text variant='paragraph.medium' align={align}>
            {`${align}: Sophie Neveu`}
          </Text>
        )}
      </For>
    </View>
  )
})

/** `maxLines` clamps the text and ends it with an ellipsis. */
export const MaxLines = meta.story({
  render: () => (
    <View maxWidth={48}>
      <Text variant='paragraph.medium' maxLines={2}>
        {passage}
      </Text>
    </View>
  )
})

export const BalancedHeading = meta.story({
  render: () => (
    <View maxWidth={64}>
      <Text variant='title.h3' wrap='balance'>
        The Chamber of Secrets has been opened, enemies of the heir beware
      </Text>
    </View>
  )
})

export const NumericAndMonospace = meta.story({
  render: () => (
    <View gap={2}>
      <Text variant='label.medium' numeric>
        1,111 / 7,777 galleons
      </Text>
      <Text variant='label.medium' monospace>
        EXPECTO-PATRONUM
      </Text>
      <Text variant='label.medium' decoration='line-through'>
        Obliviate
      </Text>
    </View>
  )
})

/** `as` picks the element and types its props. */
export const AsLink = meta.story({
  render: () => (
    <Text as='a' href='https://hogwarts.test/great-hall' variant='label.medium' color='primary'>
      Enter the Great Hall
    </Text>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Enter the Great Hall' })).toHaveAttribute(
      'href',
      'https://hogwarts.test/great-hall'
    )
  }
})
