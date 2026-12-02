import { For } from 'solid-js'
import { expect, fn } from 'storybook/test'
import IconCheck from '~icons/keyline-icons/check'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Badge } from './badge'
import type { BadgeColor, BadgeSize, BadgeVariant } from './badge'

const colors: BadgeColor[] = ['neutral', 'primary', 'critical', 'warning', 'positive']
const variants: BadgeVariant[] = ['solid', 'faded']
const sizes: BadgeSize[] = ['small', 'medium', 'large']

const meta = preview.meta({
  title: 'Core Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { children: 'Gryffindor' },
  argTypes: {
    variant: { control: 'inline-radio', options: variants },
    color: { control: 'select', options: colors },
    size: { control: 'inline-radio', options: sizes },
    icon: { control: false },
    endIcon: { control: false },
    onDismiss: { control: false }
  }
})

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { variant: 'solid', color: 'neutral', size: 'medium' },
  parameters: {
    controls: {
      disable: false,
      include: ['children', 'variant', 'color', 'size', 'rounded', 'highlighted']
    }
  }
})

export const Variants = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <For each={variants}>{(variant) => <Badge variant={variant}>{variant}</Badge>}</For>
    </View>
  )
})

export const Colors = meta.story({
  render: () => (
    <View gap={3}>
      <For each={variants}>
        {(variant) => (
          <View direction='row' gap={3} align='center'>
            <For each={colors}>
              {(color) => (
                <Badge variant={variant} color={color}>
                  {color}
                </Badge>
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
      <For each={sizes}>{(size) => <Badge size={size}>{size}</Badge>}</For>
    </View>
  )
})

export const Rounded = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <For each={variants}>
        {(variant) => (
          <Badge rounded variant={variant} color='primary'>
            {variant}
          </Badge>
        )}
      </For>
    </View>
  )
})

export const Highlighted = meta.story({
  args: { highlighted: true, children: 'Active house' }
})

export const WithIcons = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <Badge icon={IconCheck} color='positive'>
        Sorted
      </Badge>
      <Badge endIcon={IconCheck} variant='faded' color='positive'>
        Sorted
      </Badge>
      <Badge icon={IconCheck} aria-label='Sorted into Ravenclaw' />
    </View>
  )
})

/** With no text and no icon the badge is a dot, so it needs an `aria-label`. */
export const Dot = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <For each={sizes}>
        {(size) => <Badge size={size} color='critical' aria-label={`${size} owl post`} />}
      </For>
    </View>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status', { name: 'small owl post' })).toBeInTheDocument()
  }
})

export const Dismissible = meta.story({
  args: { onDismiss: fn(), dismissAriaLabel: 'Dismiss Order of the Phoenix' },
  render: (args) => (
    <Badge
      onDismiss={args.onDismiss!}
      dismissAriaLabel='Dismiss Order of the Phoenix'
      variant='faded'
    >
      Order of the Phoenix
    </Badge>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Dismiss Order of the Phoenix' }))

    await expect(args.onDismiss).toHaveBeenCalledTimes(1)
  }
})

/** Tab reaches the dismiss button and the focus ring appears. */
export const KeyboardFocus = meta.story({
  render: () => (
    <Badge onDismiss={() => {}} dismissAriaLabel='Dismiss Hufflepuff'>
      Hufflepuff
    </Badge>
  ),
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button')

    await userEvent.tab()

    await expect(button).toHaveFocus()
    await expect(getComputedStyle(button).outlineStyle).toBe('solid')
  }
})
