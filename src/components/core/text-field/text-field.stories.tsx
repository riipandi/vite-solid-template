import { For } from 'solid-js'
import { expect, fn } from 'storybook/test'
import IconCheck from '~icons/keyline-icons/check'
import IconPlus from '~icons/keyline-icons/plus'
import { Button } from '#/components/core/button'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { TextField } from './text-field'
import type { TextFieldSize, TextFieldVariant } from './text-field'

const sizes: TextFieldSize[] = ['small', 'medium', 'large', 'xlarge']
const variants: TextFieldVariant[] = ['outline', 'faded', 'headless']

const meta = preview.meta({
  title: 'Core Components/TextField',
  component: TextField,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: sizes },
    variant: { control: 'inline-radio', options: variants },
    validationState: { control: 'inline-radio', options: ['valid', 'invalid'] },
    onChange: { control: false }
  }
})

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { size: 'medium', variant: 'outline' },
  parameters: {
    controls: {
      disable: false,
      include: ['size', 'variant', 'validationState', 'disabled', 'readOnly', 'required']
    }
  },
  render: (args) => (
    <TextField {...args}>
      <TextField.Label>Name of the cryptex</TextField.Label>
      <TextField.Input placeholder='Five letters' />
      <TextField.Description>The code is printed on the vellum.</TextField.Description>
      <TextField.ErrorMessage>The cryptex does not open.</TextField.ErrorMessage>
    </TextField>
  )
})

export const Sizes = meta.story({
  render: () => (
    <View gap={4}>
      <For each={sizes}>
        {(size) => (
          <TextField size={size}>
            <TextField.Label>{size}</TextField.Label>
            <TextField.Input placeholder='Robert Langdon' />
          </TextField>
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
            <TextField size={size}>
              <TextField.Input aria-label={`Spell, ${size}`} placeholder='Expelliarmus' />
            </TextField>
            <Button size={size}>Cast</Button>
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
          <TextField variant={variant}>
            <TextField.Label>{variant}</TextField.Label>
            <TextField.Input placeholder='Sophie Neveu' />
          </TextField>
        )}
      </For>
    </View>
  )
})

export const Invalid = meta.story({
  render: () => (
    <TextField validationState='invalid' defaultValue='Voldemort'>
      <TextField.Label>Favourite professor</TextField.Label>
      <TextField.Input />
      <TextField.Description>Choose one who teaches at Hogwarts.</TextField.Description>
      <TextField.ErrorMessage>
        He taught Defence Against the Dark Arts once, but not now.
      </TextField.ErrorMessage>
    </TextField>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Favourite professor' })

    await expect(input).toBeInvalid()
    await expect(input).toHaveAccessibleDescription(/Choose one who teaches/)
  }
})

export const Disabled = meta.story({
  render: () => (
    <TextField disabled defaultValue='Sealed'>
      <TextField.Label>Vault 713</TextField.Label>
      <TextField.Input />
    </TextField>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Vault 713' })).toBeDisabled()
  }
})

export const Required = meta.story({
  render: () => (
    <TextField required>
      <TextField.Label>Your house</TextField.Label>
      <TextField.Input />
    </TextField>
  )
})

export const WithIcons = meta.story({
  render: () => (
    <View gap={4}>
      <TextField>
        <TextField.Label>Start icon</TextField.Label>
        <TextField.Input icon={IconCheck} placeholder='Verified wand' />
      </TextField>
      <TextField>
        <TextField.Label>End icon</TextField.Label>
        <TextField.Input endIcon={IconCheck} placeholder='Verified wand' />
      </TextField>
    </View>
  )
})

/** `prefix` and `suffix` are text set off by a hairline. */
export const Affixes = meta.story({
  render: () => (
    <TextField>
      <TextField.Label>Owl address</TextField.Label>
      <TextField.Input prefix='https://' suffix='.hogwarts.test' placeholder='hedwig' />
    </TextField>
  )
})

/** A slot holds any element, such as a Button. */
export const Slots = meta.story({
  render: () => (
    <TextField>
      <TextField.Label>Add a clue</TextField.Label>
      <TextField.Input
        placeholder='The Rose Line'
        startSlot={<IconPlus />}
        endSlot={
          <Button size='small' variant='ghost'>
            Save
          </Button>
        }
      />
    </TextField>
  )
})

export const MultilineSizes = meta.story({
  render: () => (
    <View gap={4}>
      <For each={['medium', 'large', 'xlarge'] as const}>
        {(size) => (
          <TextField size={size}>
            <TextField.Label>{size}</TextField.Label>
            <TextField.TextArea placeholder='Dear Harry' />
          </TextField>
        )}
      </For>
    </View>
  )
})

/** An auto-resizing text area grows with its text. */
export const AutoResize = meta.story({
  render: () => (
    <TextField>
      <TextField.Label>Letter to Hogwarts</TextField.Label>
      <TextField.TextArea autoResize />
    </TextField>
  ),
  play: async ({ canvas, userEvent }) => {
    const area = canvas.getByRole('textbox', { name: 'Letter to Hogwarts' })
    const before = area.getBoundingClientRect().height

    await userEvent.type(area, 'Dear Harry{Enter}{Enter}{Enter}{Enter}{Enter}We are pleased')

    await expect(area.getBoundingClientRect().height).toBeGreaterThan(before)
  }
})

export const TypingCallsOnChange = meta.story({
  args: { onChange: fn() },
  render: (args) => (
    <TextField onChange={args.onChange}>
      <TextField.Label>Spell</TextField.Label>
      <TextField.Input />
    </TextField>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Spell' }), 'Lumos')

    await expect(args.onChange).toHaveBeenLastCalledWith('Lumos')
  }
})

/** Tab reaches the input and the box draws the focus ring; clicking a glyph focuses the input too. */
export const KeyboardFocus = meta.story({
  render: () => (
    <TextField>
      <TextField.Label>Patronus</TextField.Label>
      <TextField.Input icon={IconCheck} />
    </TextField>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Patronus' })
    const box = input.parentElement!
    await expect(getComputedStyle(box).outlineStyle).toBe('none')

    await userEvent.tab()

    await expect(input).toHaveFocus()
    await expect(getComputedStyle(box).outlineStyle).toBe('solid')
  }
})
