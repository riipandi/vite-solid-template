import { createSignal, For, omit } from 'solid-js'
import { expect, within } from 'storybook/test'
import IconBold from '~icons/keyline-icons/bold'
import IconItalic from '~icons/keyline-icons/italic'
import IconUnderline from '~icons/keyline-icons/underline'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { ToggleGroup } from './toggle-group'
import type { ToggleGroupProps } from './toggle-group'

const sizes = ['small', 'medium', 'large', 'xlarge'] as const
const variants = ['outline', 'solid', 'ghost'] as const

const houses = ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin']

const meta = preview.meta({
  title: 'Core Components/ToggleGroup',
  component: ToggleGroup,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: sizes },
    variant: { control: 'inline-radio', options: variants },
    color: { control: 'select', options: ['neutral', 'primary', 'critical', 'positive'] },
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
    onChange: { control: false }
  }
})

type HousesProps = Pick<
  ToggleGroupProps,
  'size' | 'variant' | 'color' | 'orientation' | 'disabled'
> & {
  label?: string
  value?: string | null
  onChange?: (value: string | null) => void
}

function Houses(props: HousesProps) {
  const rest = omit(props, 'label')

  return (
    <ToggleGroup aria-label={props.label ?? 'Hogwarts houses'} defaultValue='Ravenclaw' {...rest}>
      <For each={houses}>
        {(house) => <ToggleGroup.Item value={house}>{house}</ToggleGroup.Item>}
      </For>
    </ToggleGroup>
  )
}

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { size: 'medium', variant: 'outline', orientation: 'horizontal' },
  parameters: {
    controls: {
      disable: false,
      include: ['size', 'variant', 'color', 'orientation', 'disabled']
    }
  },
  render: (args) => (
    <Houses
      size={args.size}
      variant={args.variant}
      color={args.color}
      orientation={args.orientation}
      disabled={args.disabled}
    />
  )
})

export const Sizes = meta.story({
  render: () => (
    <View gap={3}>
      <For each={sizes}>{(size) => <Houses size={size} label={`Houses, ${size}`} />}</For>
    </View>
  )
})

export const Variants = meta.story({
  render: () => (
    <View gap={3}>
      <For each={variants}>
        {(variant) => <Houses variant={variant} label={`Houses, ${variant}`} />}
      </For>
    </View>
  )
})

export const Colors = meta.story({
  render: () => (
    <View gap={3}>
      <For each={['neutral', 'primary', 'critical', 'positive'] as const}>
        {(color) => <Houses color={color} variant='ghost' label={`Houses, ${color}`} />}
      </For>
    </View>
  )
})

export const Vertical = meta.story({
  render: () => (
    <View direction='row' gap={6}>
      <Houses orientation='vertical' label='Outline houses' />
      <Houses orientation='vertical' variant='solid' label='Solid houses' />
    </View>
  )
})

/** Icon-only items are named by `aria-label`; with `multiple` every item toggles on its own. */
export const MultipleWithIcons = meta.story({
  render: () => (
    <ToggleGroup multiple aria-label='Text style' defaultValue={['bold']}>
      <ToggleGroup.Item value='bold' icon={IconBold} aria-label='Bold' />
      <ToggleGroup.Item value='italic' icon={IconItalic} aria-label='Italic' />
      <ToggleGroup.Item value='underline' icon={IconUnderline} aria-label='Underline' />
    </ToggleGroup>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Italic' }))

    await expect(canvas.getByRole('button', { name: 'Bold' })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
    await expect(canvas.getByRole('button', { name: 'Italic' })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
  }
})

export const Disabled = meta.story({
  render: () => (
    <View gap={3}>
      <ToggleGroup aria-label='One item sealed' defaultValue='Gryffindor'>
        <ToggleGroup.Item value='Gryffindor'>Gryffindor</ToggleGroup.Item>
        <ToggleGroup.Item value='Slytherin' disabled>
          Slytherin
        </ToggleGroup.Item>
      </ToggleGroup>
      <Houses disabled label='Whole group sealed' />
    </View>
  ),
  play: async ({ canvas }) => {
    const sealed = within(canvas.getByRole('group', { name: 'One item sealed' }))

    await expect(sealed.getByRole('button', { name: 'Slytherin' })).toBeDisabled()
    await expect(sealed.getByRole('button', { name: 'Gryffindor' })).toBeEnabled()
    await expect(
      within(canvas.getByRole('group', { name: 'Whole group sealed' })).getAllByRole('button')[0]
    ).toBeDisabled()
  }
})

export const Controlled = meta.story({
  render: () => {
    const [house, setHouse] = createSignal<string | null>('Gryffindor')

    return (
      <View gap={3}>
        <Houses value={house()} onChange={setHouse} />
        <span>Sorted into: {house() ?? 'nobody yet'}</span>
      </View>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Hufflepuff' }))

    await expect(canvas.getByText('Sorted into: Hufflepuff')).toBeVisible()
  }
})

/** Tab enters the group once; the arrows move between items, Home and End jump, Space and Enter toggle. */
export const KeyboardNavigation = meta.story({
  render: () => <Houses />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Ravenclaw' })).toHaveFocus()

    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Slytherin' })).toHaveFocus()
    await userEvent.keyboard('{Home}')
    await expect(canvas.getByRole('button', { name: 'Gryffindor' })).toHaveFocus()
    await userEvent.keyboard('{End}')
    await expect(canvas.getByRole('button', { name: 'Slytherin' })).toHaveFocus()

    await userEvent.keyboard(' ')
    await expect(canvas.getByRole('button', { name: 'Slytherin' })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
    await userEvent.keyboard('{ArrowLeft}{Enter}')
    await expect(canvas.getByRole('button', { name: 'Ravenclaw' })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
  }
})
