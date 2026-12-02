import { createSignal, For } from 'solid-js'
import { expect, fn } from 'storybook/test'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Checkbox, CheckboxGroup } from './checkbox'
import type { CheckboxGroupProps } from './checkbox'

const houses = ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin']

const meta = preview.meta({
  title: 'Core Components/CheckboxGroup',
  component: CheckboxGroup,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    direction: { control: 'inline-radio', options: ['column', 'row'] },
    validationState: { control: 'inline-radio', options: ['valid', 'invalid'] },
    onChange: { control: false }
  }
})

function Houses(props: CheckboxGroupProps) {
  return (
    <CheckboxGroup name='house' {...props}>
      <CheckboxGroup.Label>Houses you admire</CheckboxGroup.Label>
      <CheckboxGroup.Items>
        <For each={houses}>
          {(house) => (
            <Checkbox value={house}>
              <Checkbox.Input />
              <Checkbox.Control />
              <Checkbox.Label>{house}</Checkbox.Label>
            </Checkbox>
          )}
        </For>
      </CheckboxGroup.Items>
      <CheckboxGroup.Description>Pick as many as you like.</CheckboxGroup.Description>
      <CheckboxGroup.ErrorMessage>Pick at least one house.</CheckboxGroup.ErrorMessage>
    </CheckboxGroup>
  )
}

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { size: 'medium', direction: 'column' },
  parameters: {
    controls: { disable: false, include: ['size', 'direction', 'validationState', 'disabled'] }
  },
  render: (args) => <Houses {...args} defaultValue={['Ravenclaw']} />
})

export const Row = meta.story({ render: () => <Houses direction='row' /> })

export const Sizes = meta.story({
  render: () => (
    <View gap={5}>
      <For each={['small', 'medium', 'large'] as const}>
        {(size) => <Houses size={size} defaultValue={['Gryffindor']} />}
      </For>
    </View>
  )
})

export const Invalid = meta.story({
  render: () => <Houses validationState='invalid' />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('group', { name: 'Houses you admire' })
    ).toHaveAccessibleDescription(/Pick at least one house/)
  }
})

export const Disabled = meta.story({
  render: () => <Houses disabled defaultValue={['Slytherin']} />,
  play: async ({ canvas }) => {
    for (const input of canvas.getAllByRole('checkbox')) await expect(input).toBeDisabled()
  }
})

/** Tab to the first checkbox, Space checks it, Tab moves on; the group reports the whole list. */
export const KeyboardSelection = meta.story({
  args: { onChange: fn() },
  render: (args) => <Houses onChange={args.onChange} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await userEvent.keyboard(' ')
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.keyboard(' ')

    await expect(args.onChange).toHaveBeenLastCalledWith(['Gryffindor', 'Ravenclaw'])
    await expect(canvas.getByRole('checkbox', { name: 'Ravenclaw' })).toBeChecked()
  }
})

export const Controlled = meta.story({
  render: () => {
    const [value, setValue] = createSignal(['Hufflepuff'])

    return (
      <View gap={3}>
        <Houses value={value()} onChange={setValue} />
        <span>Chosen: {value().join(', ') || 'none'}</span>
      </View>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Slytherin'))

    await expect(canvas.getByText('Chosen: Hufflepuff, Slytherin')).toBeVisible()
  }
})
