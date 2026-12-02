import { For } from 'solid-js'
import type { Component } from 'solid-js'
import { expect } from 'storybook/test'
import IconCheck from '~icons/keyline-icons/check'
import IconChevronDown from '~icons/keyline-icons/chevron-down'
import IconChevronLeft from '~icons/keyline-icons/chevron-left'
import IconChevronRight from '~icons/keyline-icons/chevron-right'
import IconChevronUp from '~icons/keyline-icons/chevron-up'
import IconChevronsUpDown from '~icons/keyline-icons/chevrons-up-down'
import IconMinus from '~icons/keyline-icons/minus'
import IconMoreHorizontal from '~icons/keyline-icons/more-horizontal'
import IconPlus from '~icons/keyline-icons/plus'
import IconX from '~icons/keyline-icons/x'
import { Text } from '#/components/extra/text'
import { View } from '#/components/extra/view'
import { colors } from '#/styles/colors.css.ts'
import preview from '../../../../.storybook/preview.tsx'
import { Icon } from './icon'
import type { IconGlyph, IconProps } from './icon'

const glyphs: Record<string, IconGlyph> = {
  'chevron-down': IconChevronDown,
  'chevron-up': IconChevronUp,
  'chevron-left': IconChevronLeft,
  'chevron-right': IconChevronRight,
  'chevrons-up-down': IconChevronsUpDown,
  check: IconCheck,
  minus: IconMinus,
  plus: IconPlus,
  x: IconX,
  'more-horizontal': IconMoreHorizontal
}

const sizes = ['small', 'medium', 'large', 'xlarge'] as const

const meta = preview.meta({
  title: 'Extra Components/Icon',
  /** `svg` is required for the component and set for every story by `args`. */
  component: Icon as Component<Partial<IconProps>>,
  tags: ['autodocs'],
  args: { svg: IconCheck },
  argTypes: {
    svg: { control: 'select', options: Object.keys(glyphs), mapping: glyphs },
    size: { control: 'select', options: [...sizes, 4, 8, '2rem'] },
    color: { control: 'select', options: [undefined, ...Object.keys(colors.foreground)] },
    as: { control: false }
  }
})

/** The glyph comes in as `svg`; sizes and colours are the controls. */
export const Playground = meta.story({
  args: { size: 'xlarge' },
  parameters: {
    controls: { disable: false, include: ['svg', 'size', 'color', 'autoWidth', 'label'] }
  }
})

/** Every Keyline glyph the components use, 24px grid, stroke 2. */
export const Glyphs = meta.story({
  render: () => (
    <View direction='row' gap={4} wrap align='center'>
      <For each={Object.entries(glyphs)}>
        {([name, svg]) => (
          <View gap={1} align='center'>
            <Icon svg={svg} size='xlarge' />
            <Text variant='label.xsmall' color='neutralFaded'>
              {name}
            </Text>
          </View>
        )}
      </For>
    </View>
  )
})

/** A control size draws what a button of that size draws; a number is a count of 4px units; a string is a CSS length. */
export const Sizes = meta.story({
  render: () => (
    <View direction='row' gap={4} align='center'>
      <For each={sizes}>{(size) => <Icon svg={IconCheck} size={size} />}</For>
      <Icon svg={IconCheck} size={10} />
      <Icon svg={IconCheck} size='3rem' />
    </View>
  )
})

export const Colors = meta.story({
  render: () => (
    <View direction='row' gap={4} align='center'>
      <For each={Object.keys(colors.foreground) as (keyof typeof colors.foreground)[]}>
        {(color) => <Icon svg={IconCheck} size='large' color={color} label={`${color} check`} />}
      </For>
    </View>
  )
})

/** Without a size the icon is as tall as the text around it and takes its colour. */
export const InText = meta.story({
  render: () => (
    <View gap={2}>
      <Text variant='paragraph.large' color='primary'>
        <Icon svg={IconCheck} /> Sophie Neveu cracked the cryptex
      </Text>
      <Text variant='paragraph.xsmall'>
        <Icon svg={IconCheck} /> Neville Longbottom remembered the password
      </Text>
    </View>
  )
})

/** A labelled icon is an image with that name; without a label it is hidden from assistive technology. */
export const Labelled = meta.story({
  render: () => (
    <View direction='row' gap={4} align='center'>
      <Icon svg={IconCheck} size='large' label='Priory of Sion verified' />
      <Icon svg={IconChevronDown} size='large' />
    </View>
  ),
  play: async ({ canvas }) => {
    const image = canvas.getByRole('img', { name: 'Priory of Sion verified' })

    await expect(image).not.toHaveAttribute('aria-hidden')
    await expect(canvas.getAllByRole('img')).toHaveLength(1)
  }
})
