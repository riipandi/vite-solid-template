import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush, For } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { colors } from '#/styles/colors.css.ts'
import { Checkbox, CheckboxGroup } from './checkbox'
import type { CheckboxProps } from './checkbox'

const sizes = ['small', 'medium', 'large'] as const

function Option(props: CheckboxProps) {
  return (
    <Checkbox {...props}>
      <Checkbox.Input />
      <Checkbox.Control />
      <Checkbox.Label>Join Dumbledore's Army</Checkbox.Label>
      <Checkbox.Description>Meetings are in the Room of Requirement.</Checkbox.Description>
      <Checkbox.ErrorMessage>Hermione needs your signature.</Checkbox.ErrorMessage>
    </Checkbox>
  )
}

/** The box drawn after a checkbox's input. */
const box = (input: Element) => input.nextElementSibling as HTMLElement

/** The computed colour of a token, resolved through a probe element. */
function resolved(property: 'color' | 'backgroundColor', token: string) {
  const probe = document.createElement('div')
  probe.style[property] = token
  document.body.append(probe)
  const value = getComputedStyle(probe)[property]
  probe.remove()
  return value
}

describe('Checkbox Component', () => {
  test('is a checkbox named by its label and described by its description', () => {
    const { getByRole } = render(() => <Option />)
    const input = getByRole('checkbox', { name: "Join Dumbledore's Army" })

    expect(input).toHaveAccessibleDescription('Meetings are in the Room of Requirement.')
    expect(input).not.toBeChecked()
    expect(input).not.toHaveAttribute('size')
  })

  test('Space and a click on the box toggle it, and each change is reported', async () => {
    const onChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole } = render(() => <Option onChange={onChange} />)
        const input = getByRole('checkbox')

        await userEvent.tab()
        expect(input).toHaveFocus()
        await userEvent.keyboard(' ')
        expect(onChange).toHaveBeenLastCalledWith(true)
        expect(input).toBeChecked()

        await userEvent.click(box(input))
        expect(onChange).toHaveBeenLastCalledWith(false)
        expect(input).not.toBeChecked()
      },
      { scenario: 'checkbox-toggle' }
    )

    expectNoDiagnostics(artifact)
  })

  test('a controlled change shows in the input without a diagnostic', async () => {
    const { artifact } = await captureArtifact(
      async () => {
        const [checked, setChecked] = createSignal(false)
        const { getByRole } = render(() => <Option checked={checked()} onChange={setChecked} />)

        setChecked(true)
        flush()
        expect(getByRole('checkbox')).toBeChecked()
      },
      { scenario: 'checkbox-controlled' }
    )

    expectNoDiagnostics(artifact)
  })

  test('indeterminate sets the native state and draws a dash in place of the check', () => {
    const { getAllByRole } = render(() => (
      <>
        <Option defaultChecked />
        <Option indeterminate />
      </>
    ))
    const [checked, mixed] = getAllByRole('checkbox') as HTMLInputElement[]
    const glyph = (input: HTMLInputElement) =>
      box(input).querySelector('svg path')?.getAttribute('d')

    expect(mixed!.indeterminate).toBe(true)
    expect(mixed).toHaveAttribute('data-indeterminate')
    expect(glyph(mixed!)).toBeTruthy()
    expect(glyph(mixed!)).not.toBe(glyph(checked!))
  })

  test('the box is one text line tall for each size', () => {
    const heights = { small: 16, medium: 20, large: 24 }
    const { container } = render(() => (
      <For each={sizes}>
        {(size) => (
          <Checkbox size={size} data-size={size}>
            <Checkbox.Input aria-label={size} />
            <Checkbox.Control />
          </Checkbox>
        )}
      </For>
    ))

    for (const size of sizes) {
      const box = container.querySelector(`[data-size=${size}] input + div`)!

      expect(box.getBoundingClientRect().height).toBe(heights[size])
      expect(box.getBoundingClientRect().width).toBe(heights[size])
    }
  })

  test('checked fills the box in primary, invalid shows the critical border, disabled blocks input', async () => {
    const { getByRole, getAllByRole } = render(() => (
      <>
        <Option defaultChecked />
        <Option validationState='invalid' />
        <Option disabled />
      </>
    ))
    const [checked, invalid, disabled] = getAllByRole('checkbox') as HTMLInputElement[]

    expect(getComputedStyle(box(checked!)).backgroundColor).toBe(
      resolved('backgroundColor', colors.background.primary)
    )
    expect(getComputedStyle(box(invalid!)).borderTopColor).toBe(
      resolved('color', colors.border.critical)
    )
    expect(getByRole('checkbox', { name: /Join/, checked: false, description: /Hermione/ })).toBe(
      invalid
    )
    expect(disabled).toBeDisabled()
    expect(getComputedStyle(box(disabled!)).cursor).toBe('not-allowed')
    await userEvent.click(box(disabled!))
    expect(disabled).not.toBeChecked()
  })
})

describe('CheckboxGroup Component', () => {
  function Houses(props: {
    onChange?: (value: string[]) => void
    value?: string[]
    disabled?: boolean
    validationState?: 'invalid'
  }) {
    return (
      <CheckboxGroup
        name='house'
        defaultValue={['gryffindor']}
        value={props.value}
        onChange={props.onChange}
        disabled={props.disabled}
        validationState={props.validationState}
      >
        <CheckboxGroup.Label>Hogwarts houses</CheckboxGroup.Label>
        <CheckboxGroup.Items>
          <For each={['gryffindor', 'slytherin', 'ravenclaw']}>
            {(house) => (
              <Checkbox value={house}>
                <Checkbox.Input />
                <Checkbox.Control />
                <Checkbox.Label>{house}</Checkbox.Label>
              </Checkbox>
            )}
          </For>
        </CheckboxGroup.Items>
        <CheckboxGroup.Description>Pick the houses you admire.</CheckboxGroup.Description>
        <CheckboxGroup.ErrorMessage>Pick at least one house.</CheckboxGroup.ErrorMessage>
      </CheckboxGroup>
    )
  }

  test('is a labelled group whose checkboxes follow its value', () => {
    const { getByRole } = render(() => <Houses />)
    const group = getByRole('group', { name: 'Hogwarts houses' })

    expect(group).toHaveAccessibleDescription('Pick the houses you admire.')
    expect(getByRole('checkbox', { name: 'gryffindor' })).toBeChecked()
    expect(getByRole('checkbox', { name: 'slytherin' })).not.toBeChecked()
    expect(getByRole('checkbox', { name: 'slytherin' })).toHaveAttribute('name', 'house')
  })

  test('Space checks and unchecks items, reporting the whole list', async () => {
    const onChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole } = render(() => <Houses onChange={onChange} />)

        await userEvent.tab()
        await userEvent.tab()
        await userEvent.keyboard(' ')
        expect(onChange).toHaveBeenLastCalledWith(['gryffindor', 'slytherin'])
        expect(getByRole('checkbox', { name: 'slytherin' })).toBeChecked()

        await userEvent.click(box(getByRole('checkbox', { name: 'gryffindor' })))
        expect(onChange).toHaveBeenLastCalledWith(['slytherin'])
      },
      { scenario: 'checkbox-group-toggle' }
    )

    expectNoDiagnostics(artifact)
  })

  test('a controlled value shows without a diagnostic, and disabled and invalid reach the items', async () => {
    const { artifact } = await captureArtifact(
      async () => {
        const [value, setValue] = createSignal<string[]>([])
        const { getByRole, queryByText, unmount } = render(() => <Houses value={value()} />)

        setValue(['ravenclaw'])
        flush()
        expect(getByRole('checkbox', { name: 'ravenclaw' })).toBeChecked()
        expect(queryByText('Pick at least one house.')).toBeNull()
        unmount()

        const other = render(() => <Houses disabled validationState='invalid' />)
        for (const input of other.getAllByRole('checkbox')) expect(input).toBeDisabled()
        expect(other.getByRole('group', { name: 'Hogwarts houses' })).toHaveAccessibleDescription(
          /Pick at least one house/
        )
      },
      { scenario: 'checkbox-group-controlled' }
    )

    expectNoDiagnostics(artifact)
  })
})
