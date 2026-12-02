import { For } from 'solid-js'
import { expect, fn } from 'storybook/test'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { OtpField } from './otp-field'
import type { OtpFieldMode, OtpFieldSize } from './otp-field'

const sizes: OtpFieldSize[] = ['small', 'medium', 'large', 'xlarge']
const modes: OtpFieldMode[] = ['numeric', 'alphabetic', 'alphanumeric']

const meta = preview.meta({
  title: 'Core Components/OtpField',
  component: OtpField,
  tags: ['autodocs', 'unstable'],
  args: { maxLength: 6 },
  argTypes: {
    size: { control: 'inline-radio', options: sizes },
    variant: { control: 'inline-radio', options: ['outline', 'faded'] },
    mode: { control: 'inline-radio', options: modes },
    validationState: { control: 'inline-radio', options: ['valid', 'invalid'] },
    onChange: { control: false },
    onComplete: { control: false }
  }
})

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { size: 'medium', variant: 'outline', mode: 'numeric' },
  parameters: {
    controls: {
      disable: false,
      include: ['size', 'variant', 'mode', 'validationState', 'disabled']
    }
  },
  /** The length is a literal: Kobalte reads `maxLength` in an effect callback, so a control that changes it would report a diagnostic. */
  render: (args) => (
    <OtpField {...args} maxLength={6}>
      <OtpField.Label>Gringotts vault code</OtpField.Label>
      <OtpField.Input />
      <OtpField.Description>Enter the code the goblin gave you.</OtpField.Description>
      <OtpField.ErrorMessage>The goblins refuse that code.</OtpField.ErrorMessage>
    </OtpField>
  )
})

export const Sizes = meta.story({
  render: () => (
    <View gap={4}>
      <For each={sizes}>
        {(size) => (
          <OtpField maxLength={4} size={size}>
            <OtpField.Label>{size}</OtpField.Label>
            <OtpField.Input />
          </OtpField>
        )}
      </For>
    </View>
  )
})

export const Variants = meta.story({
  render: () => (
    <View gap={4}>
      <For each={['outline', 'faded'] as const}>
        {(variant) => (
          <OtpField maxLength={4} variant={variant} defaultValue='13'>
            <OtpField.Label>{variant}</OtpField.Label>
            <OtpField.Input />
          </OtpField>
        )}
      </For>
    </View>
  )
})

/** `mode` picks the characters the field accepts: digits, letters, or both. */
export const Modes = meta.story({
  render: () => (
    <View gap={4}>
      <For each={modes}>
        {(mode) => (
          <OtpField maxLength={4} mode={mode}>
            <OtpField.Label>{mode}</OtpField.Label>
            <OtpField.Input />
          </OtpField>
        )}
      </For>
    </View>
  )
})

export const Invalid = meta.story({
  render: () => (
    <OtpField maxLength={4} validationState='invalid' defaultValue='1379'>
      <OtpField.Label>Vault code</OtpField.Label>
      <OtpField.Input />
      <OtpField.ErrorMessage>The goblins refuse that code.</OtpField.ErrorMessage>
    </OtpField>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Vault code' })

    await expect(input).toBeInvalid()
    await expect(input).toHaveAccessibleDescription('The goblins refuse that code.')
  }
})

export const Disabled = meta.story({
  render: () => (
    <OtpField maxLength={4} disabled defaultValue='24'>
      <OtpField.Label>Sealed code</OtpField.Label>
      <OtpField.Input />
    </OtpField>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Sealed code' })).toBeDisabled()
  }
})

/** Typing fills the cells in order and `onComplete` reports the finished code. */
export const TypingFillsTheCells = meta.story({
  /** Kobalte's OTP field reads `onComplete` inside an effect callback when the code is complete, which Solid reports as STRICT_READ_UNTRACKED. */
  parameters: { consoleErrors: 'off' },
  args: { onComplete: fn() },
  render: (args) => {
    const onComplete = (code: string) => args.onComplete?.(code)

    return (
      <OtpField maxLength={4} onComplete={onComplete}>
        <OtpField.Label>Vault code</OtpField.Label>
        <OtpField.Input />
      </OtpField>
    )
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Vault code' }), '7134')

    await expect(args.onComplete).toHaveBeenCalledTimes(1)
    await expect(args.onComplete).toHaveBeenCalledWith('7134')
    await expect(canvas.getByText('7')).toBeInTheDocument()
  }
})

/** Tab reaches the input and the active cell draws the focus ring. */
export const KeyboardFocus = meta.story({
  render: () => (
    <OtpField maxLength={4}>
      <OtpField.Label>Vault code</OtpField.Label>
      <OtpField.Input />
    </OtpField>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Vault code' })

    await userEvent.tab()

    await expect(input).toHaveFocus()
    await expect(canvas.getByRole('group').querySelector('[data-active]')).not.toBeNull()
  }
})
