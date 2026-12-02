import { createSignal, For } from 'solid-js'
import { expect } from 'storybook/test'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Calendar } from './calendar'

/** The Hogwarts Express leaves on 1 September 1992; stories fix their dates so a story never depends on today. */
const term = new Date(1992, 8, 1)
const focused = new Date(1992, 8, 15)

const meta = preview.meta({
  title: 'Core Components/Calendar',
  component: Calendar,
  tags: ['autodocs', 'unstable'],
  argTypes: {
    selectionMode: { control: 'inline-radio', options: ['single', 'multiple', 'range'] },
    validationState: { control: 'inline-radio', options: ['valid', 'invalid'] },
    monthsToRender: { control: { type: 'number', min: 1, max: 3 } },
    onChange: { control: false },
    onFocusChange: { control: false }
  }
})

/** Every visual and state prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { selectionMode: 'single', monthsToRender: 1, disabled: false, readOnly: false },
  parameters: {
    controls: {
      disable: false,
      include: ['monthsToRender', 'disabled', 'readOnly', 'validationState']
    }
  },
  render: (args) => (
    <Calendar
      selectionMode='single'
      defaultFocusedValue={focused}
      defaultValue={focused}
      monthsToRender={args.monthsToRender}
      disabled={args.disabled}
      readOnly={args.readOnly}
      validationState={args.validationState}
    />
  )
})

export const Single = meta.story({
  render: () => (
    <Calendar selectionMode='single' defaultFocusedValue={focused} defaultValue={term} />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /September 10, 1992/ }))

    await expect(canvas.getByRole('button', { name: /September 10, 1992/ })).toHaveAttribute(
      'data-selected'
    )
    await expect(canvas.getByRole('button', { name: /September 1, 1992/ })).not.toHaveAttribute(
      'data-selected'
    )
  }
})

export const Multiple = meta.story({
  render: () => (
    <Calendar
      selectionMode='multiple'
      defaultFocusedValue={focused}
      defaultValue={[new Date(1992, 8, 1), new Date(1992, 8, 15)]}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /September 8, 1992/ }))
    await userEvent.click(canvas.getByRole('button', { name: /September 1, 1992/ }))

    await expect(canvas.getByRole('button', { name: /September 8, 1992/ })).toHaveAttribute(
      'data-selected'
    )
    await expect(canvas.getByRole('button', { name: /September 1, 1992/ })).not.toHaveAttribute(
      'data-selected'
    )
  }
})

/** The first click sets the start, the second the end; the days between take a faded fill. */
export const Range = meta.story({
  render: () => (
    <Calendar
      selectionMode='range'
      defaultFocusedValue={focused}
      defaultValue={{ start: new Date(1992, 8, 8), end: new Date(1992, 8, 12) }}
    />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /September 8, 1992/ })).toHaveAttribute(
      'data-selection-start'
    )
    await expect(canvas.getByRole('button', { name: /September 10, 1992/ })).toHaveAttribute(
      'data-selected'
    )
    await expect(canvas.getByRole('button', { name: /September 12, 1992/ })).toHaveAttribute(
      'data-selection-end'
    )
  }
})

/** Days outside `minValue` and `maxValue` are disabled, and the arrows stop at the limits. */
export const MinAndMax = meta.story({
  render: () => (
    <Calendar
      selectionMode='single'
      defaultFocusedValue={focused}
      minValue={new Date(1992, 8, 5)}
      maxValue={new Date(1992, 8, 25)}
    />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /September 4, 1992/ })).toHaveAttribute(
      'data-disabled'
    )
    await expect(canvas.getByRole('button', { name: /September 5, 1992/ })).not.toHaveAttribute(
      'data-disabled'
    )
    await expect(canvas.getByRole('button', { name: 'Next' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Previous' })).toBeDisabled()
  }
})

/** An unavailable day stays visible, struck through, and cannot be selected. */
export const UnavailableDays = meta.story({
  render: () => (
    <Calendar
      selectionMode='single'
      defaultFocusedValue={focused}
      isDateUnavailable={(date) => date.getDay() === 0 || date.getDay() === 6}
    />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /September 5, 1992/ })).toHaveAttribute(
      'data-unavailable'
    )
  }
})

/** More than one month sit side by side while there is room and stack when there is not. */
export const MonthsToRender = meta.story({
  render: () => <Calendar selectionMode='range' monthsToRender={2} defaultFocusedValue={focused} />,
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('grid')).toHaveLength(2)
  }
})

/** The first weekday, the names, and the heading follow the locale. */
export const Locales = meta.story({
  render: () => (
    <View gap={6}>
      <For each={['en-US', 'en-GB', 'fr-FR'] as const}>
        {(locale) => (
          <Calendar
            selectionMode='single'
            locale={locale}
            defaultFocusedValue={focused}
            aria-label={locale}
          />
        )}
      </For>
    </View>
  ),
  play: async ({ canvas }) => {
    const firstHeaders = canvas
      .getAllByRole('grid', { hidden: true })
      .map((grid) => grid.querySelector('th')?.textContent)

    await expect(firstHeaders[0]).toBe('Sun')
    await expect(firstHeaders[1]).toBe('Mon')
  }
})

export const Disabled = meta.story({
  render: () => <Calendar selectionMode='single' defaultFocusedValue={focused} disabled />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Next' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: /September 15, 1992/ })).toHaveAttribute(
      'data-disabled'
    )
  }
})

export const ReadOnly = meta.story({
  render: () => (
    <Calendar selectionMode='single' defaultFocusedValue={focused} defaultValue={term} readOnly />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /September 9, 1992/ }))

    await expect(canvas.getByRole('button', { name: /September 9, 1992/ })).not.toHaveAttribute(
      'data-selected'
    )
  }
})

/** `validationState='invalid'` marks the selected day as critical. */
export const Invalid = meta.story({
  render: () => (
    <Calendar
      selectionMode='single'
      defaultFocusedValue={focused}
      defaultValue={new Date(1992, 8, 6)}
      validationState='invalid'
    />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /September 6, 1992/ })).toHaveAttribute(
      'data-invalid'
    )
  }
})

export const Controlled = meta.story({
  render: () => {
    const [value, setValue] = createSignal<Date | null>(term)

    return (
      <View gap={3}>
        <Calendar
          selectionMode='single'
          defaultFocusedValue={focused}
          value={value()}
          onChange={setValue}
        />
        <span>Departure: {value()?.toLocaleDateString('en-GB') ?? 'not chosen'}</span>
      </View>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /September 3, 1992/ }))

    await expect(canvas.getByText('Departure: 03/09/1992')).toBeVisible()
  }
})

/** The arrows move by day and week, `PageUp` and `PageDown` by month, `Home` and `End` to the ends, `Enter` selects. */
export const KeyboardNavigation = meta.story({
  render: () => <Calendar selectionMode='single' locale='en-US' defaultFocusedValue={focused} />,
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('button', { name: /September 15, 1992/ }).focus()

    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: /September 16, 1992/ })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(canvas.getByRole('button', { name: /September 23, 1992/ })).toHaveFocus()
    await userEvent.keyboard('{Home}')
    await expect(canvas.getByRole('button', { name: /September 1, 1992/ })).toHaveFocus()
    await userEvent.keyboard('{End}')
    await expect(canvas.getByRole('button', { name: /September 30, 1992/ })).toHaveFocus()
    await userEvent.keyboard('{PageDown}')
    await expect(canvas.getByRole('heading', { level: 2 })).toHaveTextContent('October 1992')
    await userEvent.keyboard('{PageUp}{PageUp}')
    await expect(canvas.getByRole('heading', { level: 2 })).toHaveTextContent('August 1992')
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('button', { name: /August 30, 1992/ })).toHaveAttribute(
      'data-selected'
    )
  }
})
