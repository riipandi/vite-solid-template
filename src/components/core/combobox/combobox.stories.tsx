import { createSignal, Show } from 'solid-js'
import { expect, screen, waitFor } from 'storybook/test'
import IconBook from '~icons/keyline-icons/book'
import { Icon } from '#/components/extra/icon'
import { Text } from '#/components/extra/text'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Combobox } from './combobox'
import type { ComboboxProps } from './combobox'

const characters = [
  'Robert Langdon',
  'Sophie Neveu',
  'Leigh Teabing',
  'Katherine Solomon',
  'Vittoria Vetra',
  'Jacques Saunière'
]

type House = { id: string; name: string }

const houses: { label: string; options: House[] }[] = [
  {
    label: 'Hogwarts',
    options: [
      { id: 'gryffindor', name: 'Gryffindor' },
      { id: 'hufflepuff', name: 'Hufflepuff' },
      { id: 'ravenclaw', name: 'Ravenclaw' },
      { id: 'slytherin', name: 'Slytherin' }
    ]
  },
  { label: 'Durmstrang', options: [{ id: 'durmstrang', name: 'Durmstrang Institute' }] }
]

function Characters(
  props: Pick<
    ComboboxProps<string>,
    'size' | 'variant' | 'disabled' | 'triggerMode' | 'defaultOpen'
  > & {
    invalid?: boolean
    withIcon?: boolean
    defaultValue?: string
  }
) {
  return (
    <Combobox<string>
      options={characters}
      placeholder='Search a character'
      size={props.size}
      variant={props.variant}
      disabled={props.disabled}
      triggerMode={props.triggerMode}
      defaultOpen={props.defaultOpen}
      defaultValue={props.defaultValue}
      validationState={props.invalid ? 'invalid' : 'valid'}
      itemComponent={(item) => <Combobox.Item item={item.item}>{item.item.rawValue}</Combobox.Item>}
    >
      <Combobox.Label>Character</Combobox.Label>
      <Combobox.Control>
        {props.withIcon ? <Icon svg={IconBook} size={props.size ?? 'medium'} /> : null}
        <Combobox.Input />
        <Combobox.Trigger />
      </Combobox.Control>
      <Combobox.Description>From The Da Vinci Code.</Combobox.Description>
      <Combobox.ErrorMessage>Pick someone from the Louvre.</Combobox.ErrorMessage>
      <Combobox.Content />
    </Combobox>
  )
}

const meta = preview.meta({
  title: 'Core Components/Combobox',
  component: Characters,
  tags: ['autodocs', 'unstable'],
  /** An open list floats over the page, so the docs page shows each story in its own frame. */
  parameters: { docs: { story: { inline: false, iframeHeight: '380px' } } },
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large', 'xlarge'] },
    variant: { control: 'inline-radio', options: ['outline', 'faded', 'headless'] },
    triggerMode: { control: 'inline-radio', options: ['input', 'focus', 'manual'] }
  }
})

/** Every visual prop is a control; typing filters the list and a polite live region announces the count. */
export const Playground = meta.story({
  args: { size: 'medium', variant: 'outline', triggerMode: 'input' },
  parameters: {
    controls: { disable: false, include: ['size', 'variant', 'disabled', 'triggerMode'] }
  },
  render: (args) => (
    <Characters
      size={args.size}
      variant={args.variant}
      disabled={args.disabled}
      triggerMode={args.triggerMode}
    />
  )
})

/** Typing filters, the count is announced, ArrowDown moves the highlight while focus stays in the input, and Enter picks. */
export const FilterAndPick = meta.story({
  render: () => <Characters />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: /Character/ })

    await userEvent.click(input)
    await userEvent.keyboard('so')
    await screen.findByRole('listbox')
    await expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual([
      'Sophie Neveu',
      'Katherine Solomon'
    ])
    await waitFor(() =>
      expect(document.querySelector('[data-live-announcer]')).toHaveTextContent(
        '2 options available'
      )
    )

    await userEvent.keyboard('{ArrowDown}{ArrowDown}')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Katherine Solomon' })).toHaveAttribute(
        'data-highlighted'
      )
    )
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{Enter}')

    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(input).toHaveValue('Katherine Solomon')
  }
})

/** The trigger opens the whole list; Home and End move the highlight and Escape closes it with focus in the input. */
export const TriggerAndEscape = meta.story({
  render: () => <Characters />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: /Character/ })

    await userEvent.click(canvas.getByRole('button', { name: /Show suggestions/ }))
    await screen.findByRole('listbox')
    await expect(screen.getAllByRole('option')).toHaveLength(characters.length)
    await userEvent.keyboard('{End}')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Jacques Saunière' })).toHaveAttribute(
        'data-highlighted'
      )
    )
    await userEvent.keyboard('{Escape}')

    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(input).toHaveFocus()
  }
})

export const Open = meta.story({
  render: () => <Characters defaultOpen defaultValue='Sophie Neveu' />
})

export const WithGlyph = meta.story({ render: () => <Characters withIcon /> })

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

/** Options are objects: `optionLabel` is what the input shows, `optionTextValue` what the filter reads, and groups have labels. */
export const GroupedObjects = meta.story({
  render: () => (
    <Combobox<House, { label: string; options: House[] }>
      options={houses}
      optionValue='id'
      optionTextValue='name'
      optionLabel='name'
      optionGroupChildren='options'
      placeholder='Search a house'
      defaultOpen
      itemComponent={(item) => (
        <Combobox.Item item={item.item}>{item.item.rawValue.name}</Combobox.Item>
      )}
      sectionComponent={(item) => (
        <Combobox.Section>{item.section.rawValue.label}</Combobox.Section>
      )}
    >
      <Combobox.Label>House</Combobox.Label>
      <Combobox.Control>
        <Combobox.Input />
        <Combobox.Trigger />
      </Combobox.Control>
      <Combobox.Content />
    </Combobox>
  ),
  play: async () => {
    const label = await screen.findByText('Durmstrang')
    await waitFor(() => expect(label).toBeVisible())
  }
})

export const Controlled = meta.story({
  render: () => {
    const [value, setValue] = createSignal<string | null>(null)

    return (
      <View gap={3}>
        <Combobox<string>
          options={characters}
          value={value()}
          onChange={setValue}
          placeholder='Search a character'
          itemComponent={(item) => (
            <Combobox.Item item={item.item}>{item.item.rawValue}</Combobox.Item>
          )}
        >
          <Combobox.Label>Character</Combobox.Label>
          <Combobox.Control>
            <Combobox.Input />
            <Combobox.Trigger />
          </Combobox.Control>
          <Combobox.Content />
        </Combobox>
        <Show when={value()}>
          <Text>The chosen character is {value()}.</Text>
        </Show>
      </View>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Show suggestions/ }))
    await userEvent.click(await screen.findByRole('option', { name: 'Vittoria Vetra' }))

    await waitFor(() =>
      expect(canvas.getByText('The chosen character is Vittoria Vetra.')).toBeVisible()
    )
  }
})
