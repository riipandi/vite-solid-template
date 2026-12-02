import { createSignal, For } from 'solid-js'
import { expect, fn } from 'storybook/test'
import IconStar from '~icons/keyline-icons/star'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import type { ButtonColor, ButtonSize, ButtonVariant } from '../button'
import { ToggleButton } from './toggle-button'

const variants: ButtonVariant[] = ['solid', 'outline', 'ghost']
const colors: ButtonColor[] = ['neutral', 'primary', 'critical', 'positive', 'warning']
const sizes: ButtonSize[] = ['small', 'medium', 'large', 'xlarge']

const meta = preview.meta({
  title: 'Core Components/ToggleButton',
  component: ToggleButton,
  tags: ['autodocs'],
  args: { children: "Marauder's Map" },
  argTypes: {
    variant: { control: 'inline-radio', options: variants },
    color: { control: 'select', options: colors },
    size: { control: 'inline-radio', options: sizes },
    onChange: { control: false }
  }
})

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { variant: 'outline', color: 'neutral', size: 'medium' },
  parameters: {
    controls: {
      disable: false,
      include: ['variant', 'color', 'size', 'rounded', 'raised', 'disabled', 'defaultPressed']
    }
  }
})

export const Variants = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <For each={variants}>
        {(variant) => (
          <>
            <ToggleButton variant={variant}>{variant}</ToggleButton>
            <ToggleButton variant={variant} defaultPressed>
              {variant}
            </ToggleButton>
          </>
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
          <View direction='row' gap={3} align='center'>
            <For each={colors}>
              {(color) => (
                <ToggleButton variant={variant} color={color} defaultPressed>
                  {color}
                </ToggleButton>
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
      <For each={sizes}>
        {(size) => (
          <ToggleButton size={size} variant='outline' defaultPressed>
            {size}
          </ToggleButton>
        )}
      </For>
    </View>
  )
})

/** An icon-only toggle is square and needs an `aria-label`. */
export const IconOnly = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <ToggleButton icon={IconStar} variant='outline' aria-label='Favourite spell' />
      <ToggleButton
        icon={IconStar}
        variant='outline'
        rounded
        defaultPressed
        aria-label='Favourite wand'
      />
    </View>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Favourite wand' })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
  }
})

export const Disabled = meta.story({
  render: () => (
    <View direction='row' gap={3}>
      <ToggleButton disabled variant='outline'>
        Sealed
      </ToggleButton>
      <ToggleButton disabled defaultPressed variant='outline'>
        Sealed and on
      </ToggleButton>
    </View>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Sealed' })).toBeDisabled()
  }
})

/** Tab reaches the button; Space and Enter toggle it, and `aria-pressed` follows. */
export const KeyboardToggle = meta.story({
  args: { onChange: fn() },
  render: (args) => (
    <ToggleButton variant='outline' onChange={args.onChange}>
      Cast Lumos
    </ToggleButton>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Cast Lumos' })

    await userEvent.tab()
    await expect(button).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(args.onChange).toHaveBeenLastCalledWith(true)
    await expect(button).toHaveAttribute('aria-pressed', 'true')

    await userEvent.keyboard('{Enter}')
    await expect(args.onChange).toHaveBeenLastCalledWith(false)
    await expect(button).toHaveAttribute('aria-pressed', 'false')
  }
})

/** A render-prop child reads the pressed state. */
export const Controlled = meta.story({
  render: () => {
    const [pressed, setPressed] = createSignal(false)

    return (
      <ToggleButton variant='outline' pressed={pressed()} onChange={setPressed}>
        {(state) => (state.pressed() ? 'Nox' : 'Lumos')}
      </ToggleButton>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Lumos' }))

    await expect(canvas.getByRole('button', { name: 'Nox' })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
  }
})
