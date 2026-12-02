import { createSignal, For } from 'solid-js'
import { expect, fn } from 'storybook/test'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Switch } from './switch'
import type { SwitchProps, SwitchSize } from './switch'

const sizes: SwitchSize[] = ['small', 'medium', 'large']

const meta = preview.meta({
  title: 'Core Components/Switch',
  component: Switch,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: sizes },
    validationState: { control: 'inline-radio', options: ['valid', 'invalid'] },
    onChange: { control: false }
  }
})

function Lamp(props: SwitchProps & { label?: string; description?: string }) {
  return (
    <Switch {...props}>
      <Switch.Input />
      <Switch.Control />
      <Switch.Label>{props.label ?? 'Lumos'}</Switch.Label>
      {props.description && <Switch.Description>{props.description}</Switch.Description>}
    </Switch>
  )
}

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { size: 'medium', reversed: false },
  parameters: {
    controls: {
      disable: false,
      include: ['size', 'reversed', 'validationState', 'disabled', 'readOnly', 'required']
    }
  },
  render: (args) => (
    <Switch {...args}>
      <Switch.Input />
      <Switch.Control />
      <Switch.Label>Marauder's Map</Switch.Label>
      <Switch.Description>Shows who walks the corridors.</Switch.Description>
      <Switch.ErrorMessage>The map refuses to open.</Switch.ErrorMessage>
    </Switch>
  )
})

export const Sizes = meta.story({
  render: () => (
    <View gap={3}>
      <For each={sizes}>{(size) => <Lamp size={size} label={size} />}</For>
    </View>
  )
})

export const Checked = meta.story({
  render: () => <Lamp defaultChecked />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('switch', { name: 'Lumos' })).toBeChecked()
  }
})

/** `reversed` puts the pill after the label. */
export const Reversed = meta.story({
  render: () => <Lamp reversed description='Lights the tip of the wand.' />
})

export const WithDescription = meta.story({
  render: () => <Lamp description='Lights the tip of the wand.' />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('switch', { name: 'Lumos' })).toHaveAccessibleDescription(
      'Lights the tip of the wand.'
    )
  }
})

export const Invalid = meta.story({
  render: () => (
    <Switch validationState='invalid'>
      <Switch.Input />
      <Switch.Control />
      <Switch.Label>Invisibility cloak</Switch.Label>
      <Switch.ErrorMessage>The cloak is lost.</Switch.ErrorMessage>
    </Switch>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('switch')).toBeInvalid()
  }
})

export const Disabled = meta.story({
  render: () => (
    <View gap={3}>
      <Lamp disabled label='Off and disabled' description='Sealed by the goblins.' />
      <Lamp disabled defaultChecked label='On and disabled' />
    </View>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('switch', { name: 'Off and disabled' })).toBeDisabled()
  }
})

/** Tab reaches the switch, Space toggles it, and the pill draws the focus ring. */
export const KeyboardToggle = meta.story({
  args: { onChange: fn() },
  render: (args) => <Lamp onChange={args.onChange} />,
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('switch', { name: 'Lumos' })

    await userEvent.tab()
    await expect(input).toHaveFocus()
    await expect(getComputedStyle(input.nextElementSibling!).outlineStyle).toBe('solid')

    await userEvent.keyboard(' ')
    await expect(args.onChange).toHaveBeenLastCalledWith(true)
    await expect(input).toBeChecked()

    await userEvent.keyboard(' ')
    await expect(input).not.toBeChecked()
  }
})

export const Controlled = meta.story({
  render: () => {
    const [on, setOn] = createSignal(false)

    return (
      <View gap={2}>
        <Lamp checked={on()} onChange={setOn} label='Floo powder' />
        <span>{on() ? 'The fire burns green.' : 'The fire is orange.'}</span>
      </View>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Floo powder'))

    await expect(canvas.getByText('The fire burns green.')).toBeVisible()
  }
})
