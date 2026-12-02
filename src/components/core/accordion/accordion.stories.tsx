import { createSignal, For } from 'solid-js'
import { expect, fn } from 'storybook/test'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Accordion } from './accordion'
import type { AccordionProps } from './accordion'

const books = [
  [
    'angels',
    'Angels & Demons',
    'Robert Langdon races the Illuminati through the churches of Rome.'
  ],
  ['code', 'The Da Vinci Code', 'A cryptex in the Louvre hides the path to the Holy Grail.'],
  ['inferno', 'Inferno', 'A plague is hidden in Florence, and Dante holds the clue.']
] as const

const meta = preview.meta({
  title: 'Core Components/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  argTypes: {
    iconPosition: { control: 'inline-radio', options: ['end', 'start'] },
    onChange: { control: false }
  }
})

function Shelf(props: Partial<AccordionProps>) {
  return (
    <Accordion {...(props as AccordionProps)}>
      <For each={books}>
        {([value, title, text]) => (
          <Accordion.Item value={value}>
            <Accordion.Header>
              <Accordion.Trigger>{title}</Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content>{text}</Accordion.Content>
          </Accordion.Item>
        )}
      </For>
    </Accordion>
  )
}

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { iconPosition: 'end', multiple: false, collapsible: true },
  parameters: {
    controls: { disable: false, include: ['iconPosition', 'multiple', 'collapsible'] }
  },
  render: (args) => <Shelf {...args} defaultValue={['code']} />
})

export const IconPosition = meta.story({
  render: () => (
    <View gap={6}>
      <Shelf iconPosition='end' defaultValue={['angels']} />
      <Shelf iconPosition='start' defaultValue={['code']} />
    </View>
  )
})

export const Multiple = meta.story({
  render: () => <Shelf multiple defaultValue={['angels', 'inferno']} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Angels & Demons' })).toHaveAttribute(
      'aria-expanded',
      'true'
    )
    await expect(canvas.getByRole('button', { name: 'Inferno' })).toHaveAttribute(
      'aria-expanded',
      'true'
    )
  }
})

export const DisabledItem = meta.story({
  render: () => (
    <Accordion>
      <Accordion.Item value='open'>
        <Accordion.Header>
          <Accordion.Trigger>Open the Chamber</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>Parseltongue required.</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value='sealed' disabled>
        <Accordion.Header>
          <Accordion.Trigger>Sealed by Dumbledore</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>Never seen.</Accordion.Content>
      </Accordion.Item>
    </Accordion>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Sealed by Dumbledore' })).toBeDisabled()
  }
})

/** Tab reaches the first trigger; Space and Enter toggle it, and the arrow keys, Home, and End move focus. */
export const KeyboardNavigation = meta.story({
  args: { onChange: fn() },
  render: (args) => <Shelf collapsible onChange={args.onChange} />,
  play: async ({ args, canvas, userEvent }) => {
    const [angels, code, inferno] = ['Angels & Demons', 'The Da Vinci Code', 'Inferno'].map(
      (name) => canvas.getByRole('button', { name })
    )

    await userEvent.tab()
    await expect(angels).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(args.onChange).toHaveBeenLastCalledWith(['angels'])

    await userEvent.keyboard('{ArrowDown}')
    await expect(code).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onChange).toHaveBeenLastCalledWith(['code'])

    await userEvent.keyboard('{End}')
    await expect(inferno).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(code).toHaveFocus()
    await userEvent.keyboard('{Home}')
    await expect(angels).toHaveFocus()
  }
})

export const Controlled = meta.story({
  render: () => {
    const [value, setValue] = createSignal<string[]>(['code'])

    return (
      <View gap={3}>
        <Shelf collapsible value={value()} onChange={setValue} />
        <span>Reading: {value().join(', ') || 'nothing'}</span>
      </View>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Inferno' }))

    await expect(canvas.getByText('Reading: inferno')).toBeVisible()
  }
})
