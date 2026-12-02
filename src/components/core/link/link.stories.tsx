import { For } from 'solid-js'
import { expect } from 'storybook/test'
import IconChevronRight from '~icons/keyline-icons/chevron-right'
import { Text } from '#/components/extra/text'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Link } from './link'
import type { LinkColor, LinkVariant } from './link'

const colors: LinkColor[] = ['primary', 'critical', 'positive', 'warning', 'inherit']
const variants: LinkVariant[] = ['underline', 'plain']

const meta = preview.meta({
  title: 'Core Components/Link',
  component: Link,
  tags: ['autodocs'],
  args: { href: 'https://hogwarts.test/library', children: 'Visit the Restricted Section' },
  argTypes: {
    variant: { control: 'inline-radio', options: variants },
    color: { control: 'select', options: colors },
    icon: { control: false }
  }
})

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { variant: 'underline', color: 'primary' },
  parameters: {
    controls: { disable: false, include: ['children', 'href', 'variant', 'color', 'disabled'] }
  }
})

export const Variants = meta.story({
  render: () => (
    <View direction='row' gap={4}>
      <For each={variants}>
        {(variant) => (
          <Link href='https://hogwarts.test/library' variant={variant}>
            {variant}
          </Link>
        )}
      </For>
    </View>
  )
})

export const Colors = meta.story({
  render: () => (
    <View gap={3}>
      <For each={variants}>
        {(variant) => (
          <View direction='row' gap={4}>
            <For each={colors}>
              {(color) => (
                <Link href='https://hogwarts.test/library' variant={variant} color={color}>
                  {color}
                </Link>
              )}
            </For>
          </View>
        )}
      </For>
    </View>
  )
})

export const WithIcon = meta.story({
  args: { icon: IconChevronRight, children: 'Follow the Rose Line' }
})

export const Disabled = meta.story({
  args: { disabled: true, children: 'The vault is sealed' },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'The vault is sealed' })

    await expect(link).not.toHaveAttribute('href')
    await expect(link).toHaveAttribute('aria-disabled', 'true')
  }
})

/** A link sits in running text and takes its size from it. */
export const InText = meta.story({
  render: () => (
    <Text variant='paragraph.medium'>
      Robert Langdon follows the clues to{' '}
      <Link href='https://louvre.test/pyramid'>the Louvre pyramid</Link> and then to{' '}
      <Link href='https://rosslyn.test/chapel' color='inherit'>
        Rosslyn Chapel
      </Link>
      .
    </Text>
  )
})

/** Tab reaches the link and the focus ring appears. */
export const KeyboardFocus = meta.story({
  args: { children: 'Open the Pensieve' },
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link')

    await userEvent.tab()

    await expect(link).toHaveFocus()
    await expect(getComputedStyle(link).outlineStyle).toBe('solid')
  }
})
