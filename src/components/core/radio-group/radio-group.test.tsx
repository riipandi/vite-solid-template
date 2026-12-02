import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush, For } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { colors } from '#/styles/colors.css.ts'
import { RadioGroup } from './radio-group'
import type { RadioGroupProps } from './radio-group'

const houses = ['Gryffindor', 'Hufflepuff', 'Ravenclaw']

function Houses(props: RadioGroupProps) {
  return (
    <RadioGroup {...props}>
      <RadioGroup.Label>Sorting Hat verdict</RadioGroup.Label>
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
      <RadioGroup.Description>The hat has only one answer.</RadioGroup.Description>
      <RadioGroup.ErrorMessage>The hat is still thinking.</RadioGroup.ErrorMessage>
    </RadioGroup>
  )
}

/** The circle drawn after a radio's input. */
const circle = (input: Element) => input.nextElementSibling as HTMLElement

function resolved(property: 'color' | 'backgroundColor', token: string) {
  const probe = document.createElement('div')
  probe.style[property] = token
  document.body.append(probe)
  const value = getComputedStyle(probe)[property]
  probe.remove()
  return value
}

describe('RadioGroup Component', () => {
  test('is a labelled radio group of named radios, without leaking its props', () => {
    const { getByRole, getAllByRole } = render(() => <Houses size='large' direction='row' />)
    const group = getByRole('radiogroup', { name: 'Sorting Hat verdict' })

    expect(group).toHaveAccessibleDescription('The hat has only one answer.')
    expect(group).toHaveAttribute('aria-orientation', 'horizontal')
    expect(getAllByRole('radio').map((radio) => radio.getAttribute('value'))).toEqual(houses)
    for (const attribute of ['size', 'direction']) expect(group).not.toHaveAttribute(attribute)
  })

  test('the circle is round and fills in primary with a dot when checked', () => {
    const { getByRole } = render(() => <Houses defaultValue='Hufflepuff' />)
    const checked = circle(getByRole('radio', { name: 'Hufflepuff' }))
    const other = circle(getByRole('radio', { name: 'Gryffindor' }))

    expect(getComputedStyle(checked).borderRadius).toBe('9999px')
    expect(getComputedStyle(checked).backgroundColor).toBe(
      resolved('backgroundColor', colors.background.primary)
    )
    expect(checked.querySelector('div')).not.toBeNull()
    expect(other.querySelector('div')).toBeNull()
  })

  test('Tab reaches the checked radio and the arrow keys move and check', async () => {
    const onChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole } = render(() => <Houses defaultValue='Hufflepuff' onChange={onChange} />)

        await userEvent.tab()
        expect(getByRole('radio', { name: 'Hufflepuff' })).toHaveFocus()

        await userEvent.keyboard('{ArrowDown}')
        expect(onChange).toHaveBeenLastCalledWith('Ravenclaw')
        expect(getByRole('radio', { name: 'Ravenclaw' })).toBeChecked()

        await userEvent.keyboard('{ArrowLeft}')
        expect(onChange).toHaveBeenLastCalledWith('Hufflepuff')

        await userEvent.keyboard('{ArrowUp}')
        expect(getByRole('radio', { name: 'Gryffindor' })).toBeChecked()
      },
      { scenario: 'radio-group-arrows' }
    )

    expectNoDiagnostics(artifact, { allow: ['EFFECT_WRITES_OWN_SOURCE'] })
  })

  test('clicking the circle checks it, and a controlled value shows without a diagnostic', async () => {
    const { artifact } = await captureArtifact(
      async () => {
        const [value, setValue] = createSignal('Gryffindor')
        const onChange = vi.fn((next: string) => setValue(next))
        const { getByRole } = render(() => <Houses value={value()} onChange={onChange} />)

        await userEvent.click(circle(getByRole('radio', { name: 'Ravenclaw' })))
        expect(onChange).toHaveBeenLastCalledWith('Ravenclaw')

        setValue('Hufflepuff')
        flush()
        expect(getByRole('radio', { name: 'Hufflepuff' })).toBeChecked()
      },
      { scenario: 'radio-group-controlled' }
    )

    expectNoDiagnostics(artifact, { allow: ['EFFECT_WRITES_OWN_SOURCE'] })
  })

  test('invalid shows the critical border and disabled blocks every radio', () => {
    const { getAllByRole, unmount } = render(() => <Houses validationState='invalid' />)

    expect(getComputedStyle(circle(getAllByRole('radio')[0]!)).borderTopColor).toBe(
      resolved('color', colors.border.critical)
    )
    unmount()

    const disabled = render(() => <Houses disabled />)
    for (const radio of disabled.getAllByRole('radio')) expect(radio).toBeDisabled()
  })
})
