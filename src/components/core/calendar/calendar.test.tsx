import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { colors } from '#/styles/colors.css.ts'
import { Calendar } from './calendar'

/** The Hogwarts Express leaves on 1 September; Harry's term starts that day in 1992. */
const term = new Date(1992, 8, 1)
const focused = new Date(1992, 8, 15)

function resolved(token: string) {
  const probe = document.createElement('div')
  probe.style.backgroundColor = token
  document.body.append(probe)
  const value = getComputedStyle(probe).backgroundColor
  probe.remove()
  return value
}

/** The fill fades in over a transition, so a read waits for it to settle. */
async function fill(element: HTMLElement, token: string) {
  await vi.waitFor(() => expect(getComputedStyle(element).backgroundColor).toBe(resolved(token)))
}

function day(getByRole: ReturnType<typeof render>['getByRole'], label: RegExp | string) {
  return getByRole('button', { name: label })
}

describe('Calendar Component', () => {
  test('is a labelled group with a heading, a grid of days, and previous and next buttons', () => {
    const {
      getByRole,
      getAllByRole,
      getByRole: role
    } = render(() => (
      <Calendar selectionMode='single' defaultFocusedValue={focused} locale='en-US' />
    ))

    expect(getByRole('group')).toHaveAccessibleName(/September 1992/)
    expect(document.querySelector('header')).toBeNull()
    expect(getByRole('heading', { level: 2 })).toHaveTextContent('September 1992')
    expect(getByRole('grid')).toBeInTheDocument()
    expect(getAllByRole('gridcell').length).toBeGreaterThanOrEqual(30)
    expect(role('button', { name: 'Previous' })).toBeEnabled()
    expect(role('button', { name: 'Next' })).toBeEnabled()
    expect(day(getByRole, 'Tuesday, September 1, 1992')).toBeInTheDocument()
  })

  test('a day outside the month is hidden and the visual props do not leak', () => {
    const { container, getByRole } = render(() => (
      <Calendar selectionMode='single' monthsToRender={1} defaultFocusedValue={focused} />
    ))
    const outside = container.querySelector('[data-outside-month]')

    expect(outside).not.toBeNull()
    expect(getComputedStyle(outside!).visibility).toBe('hidden')
    expect(getByRole('group')).not.toHaveAttribute('monthsToRender')
    expect(getByRole('group')).toHaveAttribute('data-selection-mode', 'single')
  })

  test('clicking a day selects it, reports a Date, and draws it solid primary', async () => {
    const onChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole } = render(() => (
          <Calendar selectionMode='single' defaultFocusedValue={focused} onChange={onChange} />
        ))
        const target = day(getByRole, /September 3, 1992/)

        await userEvent.click(target)

        expect(onChange).toHaveBeenCalledTimes(1)
        expect(onChange.mock.calls[0]![0].getDate()).toBe(3)
        expect(target).toHaveAttribute('data-selected')
        expect(target.closest('[role="gridcell"]')).toHaveAttribute('aria-selected', 'true')
        await fill(target, colors.background.primary)
      },
      { scenario: 'calendar-click' }
    )

    expectNoDiagnostics(artifact)
  })

  test('the arrow keys, PageUp and PageDown, Shift with them, Home, and End move the focused day', async () => {
    const { getByRole } = render(() => (
      <Calendar selectionMode='single' defaultFocusedValue={focused} locale='en-US' />
    ))

    day(getByRole, /September 15, 1992/).focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(day(getByRole, /September 16, 1992/)).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    expect(day(getByRole, /September 23, 1992/)).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}{ArrowUp}')
    expect(day(getByRole, /September 15, 1992/)).toHaveFocus()
    await userEvent.keyboard('{Home}')
    expect(day(getByRole, /September 1, 1992/)).toHaveFocus()
    await userEvent.keyboard('{End}')
    expect(day(getByRole, /September 30, 1992/)).toHaveFocus()
    await userEvent.keyboard('{PageDown}')
    expect(getByRole('heading', { level: 2 })).toHaveTextContent('October 1992')
    await userEvent.keyboard('{PageUp}{PageUp}')
    expect(getByRole('heading', { level: 2 })).toHaveTextContent('August 1992')
    await userEvent.keyboard('{Shift>}{PageDown}{/Shift}')
    expect(getByRole('heading', { level: 2 })).toHaveTextContent('August 1993')
  })

  test('Enter and Space select the focused day', async () => {
    const onChange = vi.fn()
    const { getByRole } = render(() => (
      <Calendar selectionMode='single' defaultFocusedValue={focused} onChange={onChange} />
    ))

    day(getByRole, /September 15, 1992/).focus()
    await userEvent.keyboard('{Enter}')
    expect(onChange.mock.calls.at(-1)![0].getDate()).toBe(15)
    await userEvent.keyboard('{ArrowRight}')
    await userEvent.keyboard(' ')
    expect(onChange.mock.calls.at(-1)![0].getDate()).toBe(16)
  })

  test('the next and previous buttons turn the month and disable at the limits', async () => {
    const { getByRole } = render(() => (
      <Calendar
        selectionMode='single'
        defaultFocusedValue={focused}
        minValue={new Date(1992, 7, 20)}
        maxValue={new Date(1992, 9, 10)}
      />
    ))
    const heading = getByRole('heading', { level: 2 })

    await userEvent.click(getByRole('button', { name: 'Next' }))
    expect(heading).toHaveTextContent('October 1992')
    expect(getByRole('button', { name: 'Next' })).toBeDisabled()
    await userEvent.click(getByRole('button', { name: 'Previous' }))
    await userEvent.click(getByRole('button', { name: 'Previous' }))
    expect(heading).toHaveTextContent('August 1992')
    expect(getByRole('button', { name: 'Previous' })).toBeDisabled()
    expect(day(getByRole, /August 19, 1992/)).toHaveAttribute('data-disabled')
    expect(day(getByRole, /August 21, 1992/)).not.toHaveAttribute('data-disabled')
  })

  test('multiple selection toggles days and range selection takes two clicks', async () => {
    const onMultiple = vi.fn()
    const onRange = vi.fn()
    const multiple = render(() => (
      <Calendar
        selectionMode='multiple'
        defaultFocusedValue={focused}
        defaultValue={[term]}
        onChange={onMultiple}
      />
    ))

    await userEvent.click(day(multiple.getByRole, /September 2, 1992/))
    expect(onMultiple.mock.calls.at(-1)![0]).toHaveLength(2)
    await userEvent.click(day(multiple.getByRole, /September 1, 1992/))
    expect(onMultiple.mock.calls.at(-1)![0]).toHaveLength(1)
    multiple.unmount()

    const range = render(() => (
      <Calendar selectionMode='range' defaultFocusedValue={focused} onChange={onRange} />
    ))
    await userEvent.click(day(range.getByRole, /September 8, 1992/))
    await userEvent.click(day(range.getByRole, /September 11, 1992/))

    const { start, end } = onRange.mock.calls.at(-1)![0]
    expect([start.getDate(), end.getDate()]).toEqual([8, 11])
    expect(day(range.getByRole, /September 9, 1992/)).toHaveAttribute('data-selected')
    expect(day(range.getByRole, /September 8, 1992/)).toHaveAttribute('data-selection-start')
    expect(day(range.getByRole, /September 11, 1992/)).toHaveAttribute('data-selection-end')
    await fill(day(range.getByRole, /September 9, 1992/), colors.background.neutralHighlightedFaded)
    await fill(day(range.getByRole, /September 8, 1992/), colors.background.primary)
  })

  test('a range that runs in from an earlier month keeps its first day rounded and draws no bridge into a hidden day', async () => {
    const { getByRole } = render(() => (
      <Calendar
        selectionMode='range'
        defaultFocusedValue={focused}
        defaultValue={{ start: new Date(1992, 7, 27), end: new Date(1992, 8, 4) }}
        locale='en-US'
      />
    ))
    const first = day(getByRole, /September 1, 1992/)
    const second = day(getByRole, /September 2, 1992/)

    expect(first).toHaveAttribute('data-selected')
    expect(getComputedStyle(first).borderTopLeftRadius).not.toBe('0px')
    expect(getComputedStyle(first, '::before').content).toBe('none')
    expect(getComputedStyle(second).borderTopLeftRadius).toBe('0px')
    expect(getComputedStyle(second, '::before').content).not.toBe('none')
  })

  test('Escape cancels a range in progress', async () => {
    const onChange = vi.fn()
    const { getByRole } = render(() => (
      <Calendar selectionMode='range' defaultFocusedValue={focused} onChange={onChange} />
    ))

    await userEvent.click(day(getByRole, /September 8, 1992/))
    await userEvent.keyboard('{Escape}')
    await userEvent.click(day(getByRole, /September 20, 1992/))

    expect(onChange).not.toHaveBeenCalled()
  })

  test('an unavailable day cannot be selected', async () => {
    const onChange = vi.fn()
    const { getByRole } = render(() => (
      <Calendar
        selectionMode='single'
        defaultFocusedValue={focused}
        isDateUnavailable={(date) => date.getDay() === 0}
        onChange={onChange}
      />
    ))
    const sunday = day(getByRole, /September 6, 1992/)

    sunday.click()
    flush()

    expect(sunday).toHaveAttribute('data-unavailable')
    expect(onChange).not.toHaveBeenCalled()
  })

  test('the first weekday follows the locale', () => {
    const us = render(() => (
      <Calendar selectionMode='single' defaultFocusedValue={focused} locale='en-US' />
    ))
    const usFirst = us.container.querySelector('th')!.textContent
    us.unmount()
    const gb = render(() => (
      <Calendar selectionMode='single' defaultFocusedValue={focused} locale='en-GB' />
    ))

    expect(usFirst).toBe('Sun')
    expect(gb.container.querySelector('th')!.textContent).toBe('Mon')
  })

  test('monthsToRender draws that many grids under one heading', () => {
    const { getAllByRole, getByRole } = render(() => (
      <Calendar
        selectionMode='single'
        monthsToRender={2}
        defaultFocusedValue={focused}
        locale='en-US'
      />
    ))

    expect(getAllByRole('grid')).toHaveLength(2)
    expect(getByRole('heading', { level: 2 }).textContent).toMatch(/September.*October 1992/)
  })

  test('an invalid selected day is critical, and a disabled calendar disables every day', async () => {
    const invalid = render(() => (
      <Calendar
        selectionMode='single'
        defaultFocusedValue={focused}
        defaultValue={focused}
        validationState='invalid'
      />
    ))

    await fill(day(invalid.getByRole, /September 15, 1992/), colors.background.critical)
    invalid.unmount()

    const disabled = render(() => (
      <Calendar selectionMode='single' defaultFocusedValue={focused} disabled />
    ))

    expect(day(disabled.getByRole, /September 15, 1992/)).toHaveAttribute('data-disabled')
    expect(disabled.getByRole('button', { name: 'Next' })).toBeDisabled()
  })

  test('a controlled value shows without a diagnostic', async () => {
    const onChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const [value, setValue] = createSignal<Date | null>(term)
        const { getByRole } = render(() => (
          <Calendar
            selectionMode='single'
            defaultFocusedValue={focused}
            value={value()}
            onChange={(next) => {
              onChange(next)
              setValue(next)
            }}
          />
        ))

        expect(day(getByRole, /September 1, 1992/)).toHaveAttribute('data-selected')
        setValue(new Date(1992, 8, 9))
        flush()
        expect(day(getByRole, /September 9, 1992/)).toHaveAttribute('data-selected')
        expect(day(getByRole, /September 1, 1992/)).not.toHaveAttribute('data-selected')
        await userEvent.click(day(getByRole, /September 12, 1992/))
        expect(onChange.mock.calls.at(-1)![0].getDate()).toBe(12)
      },
      { scenario: 'calendar-controlled' }
    )

    expectNoDiagnostics(artifact)
  })
})
