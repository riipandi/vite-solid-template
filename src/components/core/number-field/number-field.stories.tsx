import { createSignal, For } from 'solid-js'
import { expect } from 'storybook/test'
import IconStar from '~icons/keyline-icons/star'
import { Button } from '#/components/core/button'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { NumberField } from './number-field'
import type { NumberFieldSize, NumberFieldVariant } from './number-field'

const sizes: NumberFieldSize[] = ['small', 'medium', 'large', 'xlarge']
const variants: NumberFieldVariant[] = ['outline', 'faded', 'headless']

const meta = preview.meta({
  title: 'Core Components/NumberField',
  component: NumberField,
  tags: ['autodocs', 'unstable'],
  argTypes: {
    size: { control: 'inline-radio', options: sizes },
    variant: { control: 'inline-radio', options: variants },
    validationState: { control: 'inline-radio', options: ['valid', 'invalid'] },
    onChange: { control: false },
    onRawValueChange: { control: false }
  }
})

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { size: 'medium', variant: 'outline', minValue: 0, maxValue: 10, defaultValue: 3 },
  parameters: {
    controls: {
      disable: false,
      include: [
        'size',
        'variant',
        'validationState',
        'disabled',
        'readOnly',
        'required',
        'minValue',
        'maxValue',
        'step'
      ]
    }
  },
  render: (args) => (
    <NumberField {...args}>
      <NumberField.Label>Owls to send</NumberField.Label>
      <NumberField.Input />
      <NumberField.Description>The owlery holds ten.</NumberField.Description>
      <NumberField.ErrorMessage>Too many owls for the owlery.</NumberField.ErrorMessage>
    </NumberField>
  )
})

export const Sizes = meta.story({
  render: () => (
    <View gap={4}>
      <For each={sizes}>
        {(size) => (
          <NumberField size={size} defaultValue={7}>
            <NumberField.Label>{size}</NumberField.Label>
            <NumberField.Input />
          </NumberField>
        )}
      </For>
    </View>
  )
})

/** A field and a Button of one size are one height. */
export const NextToButtons = meta.story({
  render: () => (
    <View gap={3}>
      <For each={sizes}>
        {(size) => (
          <View direction='row' gap={2} align='center'>
            <NumberField size={size} defaultValue={2}>
              <NumberField.Input aria-label={`Galleons, ${size}`} />
            </NumberField>
            <Button size={size}>Buy</Button>
          </View>
        )}
      </For>
    </View>
  )
})

export const Variants = meta.story({
  render: () => (
    <View gap={4}>
      <For each={variants}>
        {(variant) => (
          <NumberField variant={variant} defaultValue={12}>
            <NumberField.Label>{variant}</NumberField.Label>
            <NumberField.Input />
          </NumberField>
        )}
      </For>
    </View>
  )
})

export const Invalid = meta.story({
  render: () => (
    <NumberField validationState='invalid' defaultValue={14}>
      <NumberField.Label>Chapters in the book</NumberField.Label>
      <NumberField.Input />
      <NumberField.Description>Count only the numbered ones.</NumberField.Description>
      <NumberField.ErrorMessage>The book has thirteen chapters.</NumberField.ErrorMessage>
    </NumberField>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole('spinbutton', { name: 'Chapters in the book' })

    await expect(input).toBeInvalid()
    await expect(input).toHaveAccessibleDescription(/Count only the numbered ones/)
  }
})

export const Disabled = meta.story({
  render: () => (
    <NumberField disabled defaultValue={713}>
      <NumberField.Label>Vault</NumberField.Label>
      <NumberField.Input />
    </NumberField>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('spinbutton', { name: 'Vault' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Increase' })).toBeDisabled()
  }
})

export const Required = meta.story({
  render: () => (
    <NumberField required>
      <NumberField.Label>Wand length in inches</NumberField.Label>
      <NumberField.Input />
    </NumberField>
  )
})

/** The steppers stop at `minValue` and `maxValue`. */
export const Limits = meta.story({
  render: () => (
    <NumberField defaultValue={9} minValue={0} maxValue={10}>
      <NumberField.Label>Platform number</NumberField.Label>
      <NumberField.Input />
    </NumberField>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Increase' }))

    await expect(canvas.getByRole('spinbutton')).toHaveAttribute('aria-valuenow', '10')
    await expect(canvas.getByRole('button', { name: 'Increase' })).toBeDisabled()
  }
})

/** `formatOptions` formats the value for the locale; the raw number is what the form submits. */
export const Formatted = meta.story({
  render: () => (
    <View gap={4}>
      <NumberField
        defaultValue={4}
        step={0.5}
        formatOptions={{ style: 'currency', currency: 'GBP' }}
      >
        <NumberField.Label>Price of a wand</NumberField.Label>
        <NumberField.Input />
      </NumberField>
      <NumberField
        defaultValue={0.45}
        step={0.05}
        formatOptions={{ style: 'percent' }}
        minValue={0}
        maxValue={1}
      >
        <NumberField.Label>Chance of rain at Hogwarts</NumberField.Label>
        <NumberField.Input />
      </NumberField>
    </View>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('spinbutton', { name: 'Price of a wand' })).toHaveDisplayValue(
      '£4.00'
    )
  }
})

export const GlyphAndAffixes = meta.story({
  render: () => (
    <View gap={4}>
      <NumberField defaultValue={3}>
        <NumberField.Label>Glyph</NumberField.Label>
        <NumberField.Input icon={IconStar} />
      </NumberField>
      <NumberField defaultValue={3}>
        <NumberField.Label>Affixes</NumberField.Label>
        <NumberField.Input prefix='x' suffix='owls' />
      </NumberField>
    </View>
  )
})

export const Controlled = meta.story({
  render: () => {
    const [value, setValue] = createSignal('3')

    return (
      <View gap={3}>
        <NumberField value={value()} onChange={setValue} minValue={0}>
          <NumberField.Label>Pages read</NumberField.Label>
          <NumberField.Input />
        </NumberField>
        <span>Pages: {value()}</span>
      </View>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Increase' }))

    await expect(canvas.getByText('Pages: 4')).toBeVisible()
  }
})

/** Arrow keys step, `PageUp` and `PageDown` take the large step, `Home` and `End` jump to the limits. */
export const KeyboardNavigation = meta.story({
  render: () => (
    <NumberField defaultValue={20} minValue={0} maxValue={100} largeStep={25}>
      <NumberField.Label>Page</NumberField.Label>
      <NumberField.Input />
    </NumberField>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('spinbutton', { name: 'Page' })

    await userEvent.tab()
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(input).toHaveAttribute('aria-valuenow', '21')
    await userEvent.keyboard('{ArrowDown}{ArrowDown}')
    await expect(input).toHaveAttribute('aria-valuenow', '19')
    await userEvent.keyboard('{PageUp}')
    await expect(input).toHaveAttribute('aria-valuenow', '25')
    await userEvent.keyboard('{PageDown}')
    await expect(input).toHaveAttribute('aria-valuenow', '0')
    await userEvent.keyboard('{End}')
    await expect(input).toHaveAttribute('aria-valuenow', '100')
    await userEvent.keyboard('{Home}')
    await expect(input).toHaveAttribute('aria-valuenow', '0')
  }
})
