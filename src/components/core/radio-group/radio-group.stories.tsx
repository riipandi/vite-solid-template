import { createSignal, For } from 'solid-js'
import { expect, fn } from 'storybook/test'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { RadioGroup } from './radio-group'
import type { RadioGroupProps, RadioGroupSize } from './radio-group'

const sizes: RadioGroupSize[] = ['small', 'medium', 'large']
const houses = ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin']

const meta = preview.meta({
  title: 'Core Components/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: sizes },
    direction: { control: 'inline-radio', options: ['column', 'row'] },
    validationState: { control: 'inline-radio', options: ['valid', 'invalid'] },
    onChange: { control: false }
  }
})

function Houses(props: RadioGroupProps) {
  return (
    <RadioGroup {...props}>
      <RadioGroup.Label>Where does the Sorting Hat place you?</RadioGroup.Label>
      <RadioGroup.Items>
        <For each={houses}>
          {(house) => (
            <RadioGroup.Item value={house}>
              <RadioGroup.ItemInput />
              <RadioGroup.ItemControl />
              <RadioGroup.ItemLabel>{house}</RadioGroup.ItemLabel>
            </RadioGroup.Item>
          )}
        </For>
      </RadioGroup.Items>
      <RadioGroup.Description>The hat listens to your choice.</RadioGroup.Description>
      <RadioGroup.ErrorMessage>The hat needs an answer.</RadioGroup.ErrorMessage>
    </RadioGroup>
  )
}

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { size: 'medium', direction: 'column' },
  parameters: {
    controls: {
      disable: false,
      include: ['size', 'direction', 'validationState', 'disabled', 'readOnly', 'required']
    }
  },
  render: (args) => <Houses {...args} defaultValue='Ravenclaw' />
})

export const Sizes = meta.story({
  render: () => (
    <View gap={5}>
      <For each={sizes}>{(size) => <Houses size={size} defaultValue='Gryffindor' />}</For>
    </View>
  )
})

export const Row = meta.story({ render: () => <Houses direction='row' defaultValue='Slytherin' /> })

export const Invalid = meta.story({
  render: () => <Houses validationState='invalid' />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('radiogroup')).toHaveAccessibleDescription(
      /The hat needs an answer/
    )
  }
})

export const Disabled = meta.story({
  render: () => <Houses disabled defaultValue='Hufflepuff' />,
  play: async ({ canvas }) => {
    for (const radio of canvas.getAllByRole('radio')) await expect(radio).toBeDisabled()
  }
})

/** Tab lands on the checked radio; the arrow keys move and check, wrapping at the ends. */
export const KeyboardSelection = meta.story({
  args: { onChange: fn() },
  render: (args) => <Houses onChange={args.onChange} defaultValue='Gryffindor' />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('radio', { name: 'Gryffindor' })).toHaveFocus()
    await expect(
      getComputedStyle(canvas.getByRole('radio', { name: 'Gryffindor' }).nextElementSibling!)
        .outlineStyle
    ).toBe('solid')

    await userEvent.keyboard('{ArrowDown}')
    await expect(args.onChange).toHaveBeenLastCalledWith('Hufflepuff')

    await userEvent.keyboard('{ArrowRight}')
    await expect(args.onChange).toHaveBeenLastCalledWith('Ravenclaw')

    await userEvent.keyboard('{ArrowUp}')
    await expect(canvas.getByRole('radio', { name: 'Hufflepuff' })).toBeChecked()

    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}')
    await expect(canvas.getByRole('radio', { name: 'Slytherin' })).toBeChecked()
  }
})

export const Controlled = meta.story({
  render: () => {
    const [value, setValue] = createSignal('Hufflepuff')

    return (
      <View gap={3}>
        <Houses value={value()} onChange={setValue} />
        <span>Sorted into {value()}.</span>
      </View>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Slytherin'))

    await expect(canvas.getByText('Sorted into Slytherin.')).toBeVisible()
  }
})
