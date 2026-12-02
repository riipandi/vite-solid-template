import { createSignal, For } from 'solid-js'
import { expect, fn } from 'storybook/test'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Checkbox } from './checkbox'
import type { CheckboxProps, CheckboxSize } from './checkbox'

const sizes: CheckboxSize[] = ['small', 'medium', 'large']

const meta = preview.meta({
  title: 'Core Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: sizes },
    validationState: { control: 'inline-radio', options: ['valid', 'invalid'] },
    onChange: { control: false }
  }
})

function Option(props: CheckboxProps & { label?: string; description?: string }) {
  return (
    <Checkbox {...props}>
      <Checkbox.Input />
      <Checkbox.Control />
      <Checkbox.Label>{props.label ?? "Join Dumbledore's Army"}</Checkbox.Label>
      {props.description && <Checkbox.Description>{props.description}</Checkbox.Description>}
    </Checkbox>
  )
}

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { size: 'medium' },
  parameters: {
    controls: {
      disable: false,
      include: ['size', 'validationState', 'disabled', 'readOnly', 'required', 'indeterminate']
    }
  },
  render: (args) => (
    <Checkbox {...args}>
      <Checkbox.Input />
      <Checkbox.Control />
      <Checkbox.Label>Accept the Hogwarts letter</Checkbox.Label>
      <Checkbox.Description>Owl post arrives before 31 July.</Checkbox.Description>
      <Checkbox.ErrorMessage>The Ministry needs your reply.</Checkbox.ErrorMessage>
    </Checkbox>
  )
})

export const Sizes = meta.story({
  render: () => (
    <View gap={3}>
      <For each={sizes}>{(size) => <Option size={size} label={size} />}</For>
    </View>
  )
})

export const Checked = meta.story({
  render: () => <Option defaultChecked />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox', { name: "Join Dumbledore's Army" })).toBeChecked()
  }
})

/** Indeterminate shows a dash, for a "select all" with some of its items chosen. */
export const Indeterminate = meta.story({
  render: () => <Option indeterminate label='Select all houses' />,
  play: async ({ canvas }) => {
    const input = canvas.getByRole('checkbox', { name: 'Select all houses' }) as HTMLInputElement

    await expect(input.indeterminate).toBe(true)
  }
})

export const WithDescription = meta.story({
  render: () => <Option description='Meetings are held in the Room of Requirement.' />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('checkbox', { name: "Join Dumbledore's Army" })
    ).toHaveAccessibleDescription('Meetings are held in the Room of Requirement.')
  }
})

export const Invalid = meta.story({
  render: () => (
    <Checkbox validationState='invalid'>
      <Checkbox.Input />
      <Checkbox.Control />
      <Checkbox.Label>I solemnly swear that I am up to no good</Checkbox.Label>
      <Checkbox.ErrorMessage>Mischief must be sworn before the map opens.</Checkbox.ErrorMessage>
    </Checkbox>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole('checkbox')

    await expect(input).toBeInvalid()
    await expect(input).toHaveAccessibleDescription(/Mischief must be sworn/)
  }
})

export const Disabled = meta.story({
  render: () => (
    <View gap={3}>
      <Option disabled label='Unchecked and disabled' description='Sealed by the goblins.' />
      <Option disabled defaultChecked label='Checked and disabled' />
    </View>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox', { name: 'Unchecked and disabled' })).toBeDisabled()
  }
})

/** Tab reaches the checkbox, Space toggles it, and the box draws the focus ring. */
export const KeyboardToggle = meta.story({
  args: { onChange: fn() },
  render: (args) => <Option onChange={args.onChange} />,
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('checkbox', { name: "Join Dumbledore's Army" })

    await userEvent.tab()
    await expect(input).toHaveFocus()
    await expect(getComputedStyle(input.nextElementSibling!).outlineStyle).toBe('solid')

    await userEvent.keyboard(' ')
    await expect(args.onChange).toHaveBeenLastCalledWith(true)
    await expect(input).toBeChecked()

    await userEvent.keyboard(' ')
    await expect(args.onChange).toHaveBeenLastCalledWith(false)
    await expect(input).not.toBeChecked()
  }
})

/** Clicking the box or the label toggles it. */
export const Controlled = meta.story({
  render: () => {
    const [checked, setChecked] = createSignal(false)

    return (
      <View gap={2}>
        <Option checked={checked()} onChange={setChecked} label='Cast the spell' />
        <span>{checked() ? 'The spell is cast.' : 'The wand is still.'}</span>
      </View>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Cast the spell'))

    await expect(canvas.getByText('The spell is cast.')).toBeVisible()
    await expect(canvas.getByRole('checkbox')).toBeChecked()
  }
})
