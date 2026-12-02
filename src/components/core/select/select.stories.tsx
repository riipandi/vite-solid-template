import { createSignal, Show } from 'solid-js'
import { expect, screen, waitFor } from 'storybook/test'
import IconBook from '~icons/keyline-icons/book'
import { Text } from '#/components/extra/text'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Select } from './select'
import type { SelectProps } from './select'

const characters = [
  'Robert Langdon',
  'Sophie Neveu',
  'Leigh Teabing',
  'Katherine Solomon',
  'Vittoria Vetra'
]

type House = { id: string; name: string; disabled?: boolean }

const houses: { label: string; options: House[] }[] = [
  {
    label: 'Hogwarts',
    options: [
      { id: 'gryffindor', name: 'Gryffindor' },
      { id: 'hufflepuff', name: 'Hufflepuff' },
      { id: 'ravenclaw', name: 'Ravenclaw' },
      { id: 'slytherin', name: 'Slytherin', disabled: true }
    ]
  },
  {
    label: 'Beauxbatons',
    options: [{ id: 'beauxbatons', name: 'Beauxbatons Academy' }]
  }
]

function Characters(
  props: Pick<
    SelectProps<string>,
    'size' | 'variant' | 'disabled' | 'defaultOpen' | 'placeholder'
  > & {
    invalid?: boolean
    withIcon?: boolean
    defaultValue?: string
  }
) {
  return (
    <Select<string>
      options={characters}
      placeholder={props.placeholder ?? 'Choose a character'}
      size={props.size}
      variant={props.variant}
      disabled={props.disabled}
      defaultOpen={props.defaultOpen}
      defaultValue={props.defaultValue}
      validationState={props.invalid ? 'invalid' : 'valid'}
      itemComponent={(item) => <Select.Item item={item.item}>{item.item.rawValue}</Select.Item>}
    >
      <Select.Label>Character</Select.Label>
      <Select.Trigger icon={props.withIcon ? IconBook : undefined} />
      <Select.Description>From The Da Vinci Code.</Select.Description>
      <Select.ErrorMessage>Pick someone from the Louvre.</Select.ErrorMessage>
      <Select.Content />
    </Select>
  )
}

const meta = preview.meta({
  title: 'Core Components/Select',
  component: Characters,
  tags: ['autodocs'],
  /** An open list floats over the page, so the docs page shows each story in its own frame. */
  parameters: { docs: { story: { inline: false, iframeHeight: '380px' } } },
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large', 'xlarge'] },
    variant: { control: 'inline-radio', options: ['outline', 'faded', 'headless'] }
  }
})

/** Every visual prop is a control; the list is as wide as the trigger and scales up from it. */
export const Playground = meta.story({
  args: { size: 'medium', variant: 'outline', placeholder: 'Choose a character' },
  parameters: {
    controls: { disable: false, include: ['size', 'variant', 'disabled', 'placeholder'] }
  },
  render: (args) => (
    <Characters
      size={args.size}
      variant={args.variant}
      disabled={args.disabled}
      placeholder={args.placeholder}
    />
  )
})

/** ArrowDown opens it, the arrows move, Enter picks Sophie Neveu, and focus returns to the trigger. */
export const KeyboardPick = meta.story({
  render: () => <Characters />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: /Character/ })

    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await screen.findByRole('listbox')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Robert Langdon' })).toHaveAttribute(
        'data-highlighted'
      )
    )
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Sophie Neveu' })).toHaveAttribute(
        'data-highlighted'
      )
    )
    await userEvent.keyboard('{Enter}')

    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await waitFor(() => expect(trigger).toHaveFocus())
    await expect(trigger).toHaveTextContent('Sophie Neveu')
  }
})

/** Home, End, and typeahead move the highlight, and Escape closes the list with focus on the trigger. */
export const TypeaheadAndEscape = meta.story({
  render: () => <Characters />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: /Character/ })

    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    await screen.findByRole('listbox')
    await userEvent.keyboard('{End}')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Vittoria Vetra' })).toHaveAttribute(
        'data-highlighted'
      )
    )
    await userEvent.keyboard('{Home}')
    await userEvent.keyboard('k')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Katherine Solomon' })).toHaveAttribute(
        'data-highlighted'
      )
    )

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await waitFor(() => expect(trigger).toHaveFocus())
  }
})

export const Open = meta.story({
  render: () => <Characters defaultOpen defaultValue='Leigh Teabing' />
})

export const WithGlyph = meta.story({
  render: () => <Characters withIcon defaultValue='Robert Langdon' />
})

export const Sizes = meta.story({
  render: () => (
    <View gap={3}>
      <Characters size='small' />
      <Characters size='medium' />
      <Characters size='large' />
      <Characters size='xlarge' />
    </View>
  )
})

export const Variants = meta.story({
  render: () => (
    <View gap={3}>
      <Characters variant='outline' />
      <Characters variant='faded' />
    </View>
  )
})

export const Invalid = meta.story({ render: () => <Characters invalid /> })

export const Disabled = meta.story({
  render: () => <Characters disabled defaultValue='Sophie Neveu' />
})

/** Options are objects: the text comes from `optionTextValue`, a disabled option is skipped, and a group has a label. */
export const GroupedObjects = meta.story({
  render: () => (
    <Select<House, { label: string; options: House[] }>
      options={houses}
      optionValue='id'
      optionTextValue='name'
      optionDisabled='disabled'
      optionGroupChildren='options'
      defaultValue={houses[0]?.options[0]}
      defaultOpen
      itemComponent={(item) => (
        <Select.Item item={item.item}>{item.item.rawValue.name}</Select.Item>
      )}
      sectionComponent={(item) => <Select.Section>{item.section.rawValue.label}</Select.Section>}
    >
      <Select.Label>House</Select.Label>
      <Select.Trigger />
      <Select.Content />
    </Select>
  ),
  play: async () => {
    const label = await screen.findByText('Beauxbatons')
    await waitFor(() => expect(label).toBeVisible())
    await expect(screen.getByRole('option', { name: 'Slytherin' })).toHaveAttribute(
      'aria-disabled',
      'true'
    )
  }
})

/** `multiple` keeps the list open; the trigger lists the choices. */
export const Multiple = meta.story({
  render: () => (
    <Select<string>
      multiple
      options={characters}
      defaultValue={['Robert Langdon', 'Sophie Neveu']}
      placeholder='Choose characters'
      itemComponent={(item) => <Select.Item item={item.item}>{item.item.rawValue}</Select.Item>}
    >
      <Select.Label>Characters</Select.Label>
      <Select.Trigger />
      <Select.Content />
    </Select>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: /Characters/ })

    await expect(trigger).toHaveTextContent('Robert Langdon, Sophie Neveu')
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole('option', { name: 'Leigh Teabing' }))
    await waitFor(() => expect(trigger).toHaveTextContent('Leigh Teabing'))
    await waitFor(() => expect(screen.getByRole('listbox')).toBeVisible())
  }
})

export const Controlled = meta.story({
  render: () => {
    const [value, setValue] = createSignal<string | null>('Katherine Solomon')

    return (
      <View gap={3}>
        <Select<string>
          options={characters}
          value={value() ?? undefined}
          onChange={setValue}
          itemComponent={(item) => <Select.Item item={item.item}>{item.item.rawValue}</Select.Item>}
        >
          <Select.Label>Character</Select.Label>
          <Select.Trigger />
          <Select.Content />
        </Select>
        <Show when={value()}>
          <Text>The chosen character is {value()}.</Text>
        </Show>
      </View>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Character/ }))
    await userEvent.click(await screen.findByRole('option', { name: 'Vittoria Vetra' }))

    await waitFor(() =>
      expect(canvas.getByText('The chosen character is Vittoria Vetra.')).toBeVisible()
    )
  }
})
