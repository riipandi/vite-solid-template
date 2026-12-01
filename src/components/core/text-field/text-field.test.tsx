import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush, For } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import IconCheck from '~icons/keyline-icons/check'
import { Button } from '#/components/core/button'
import { colors } from '#/styles/colors.css.ts'
import { TextField } from './text-field'

const sizes = ['small', 'medium', 'large', 'xlarge'] as const

function Basic(props: { size?: (typeof sizes)[number]; invalid?: boolean }) {
  return (
    <TextField size={props.size} validationState={props.invalid ? 'invalid' : 'valid'}>
      <TextField.Label>Name of the house</TextField.Label>
      <TextField.Input />
      <TextField.Description>As written on the Sorting Hat.</TextField.Description>
      <TextField.ErrorMessage>The hat has no such house.</TextField.ErrorMessage>
    </TextField>
  )
}

describe('TextField Component', () => {
  test('names the input from its label and describes it, with the error only when invalid', () => {
    const { getByRole, queryByText, unmount } = render(() => <Basic />)

    expect(getByRole('textbox', { name: 'Name of the house' })).toHaveAccessibleDescription(
      'As written on the Sorting Hat.'
    )
    expect(queryByText('The hat has no such house.')).toBeNull()
    unmount()

    const invalid = render(() => <Basic invalid />)
    const input = invalid.getByRole('textbox', { name: 'Name of the house' })

    expect(input).toBeInvalid()
    expect(input).toHaveAccessibleDescription(/The hat has no such house/)
  })

  test('a field and a Button of every size are one height', () => {
    const { container } = render(() => (
      <>
        <For each={sizes}>
          {(size) => (
            <div>
              <TextField size={size}>
                <TextField.Input aria-label={size} />
              </TextField>
              <Button size={size}>Alohomora</Button>
            </div>
          )}
        </For>
      </>
    ))

    for (const row of Array.from(container.children)) {
      const box = row.querySelector('input')!.parentElement!
      const button = row.querySelector('button')!

      expect(box.getBoundingClientRect().height).toBe(button.getBoundingClientRect().height)
    }
  })

  test('an invalid field shows the critical border and a disabled one is dimmed', () => {
    const reference = document.createElement('div')
    reference.style.color = colors.border.critical
    document.body.append(reference)
    const { getByLabelText } = render(() => (
      <>
        <TextField validationState='invalid'>
          <TextField.Label>Invalid</TextField.Label>
          <TextField.Input />
        </TextField>
        <TextField disabled>
          <TextField.Label>Disabled</TextField.Label>
          <TextField.Input />
        </TextField>
      </>
    ))
    const box = (label: string) => getByLabelText(label).parentElement!

    expect(getComputedStyle(box('Invalid')).borderTopColor).toBe(getComputedStyle(reference).color)
    expect(getByLabelText('Disabled')).toBeDisabled()
    expect(getComputedStyle(box('Disabled')).cursor).toBe('not-allowed')
    reference.remove()
  })

  test('draws glyphs, slots, and affixes around the input without leaking props', () => {
    const { getByLabelText, getByText, container } = render(() => (
      <TextField size='large' variant='faded'>
        <TextField.Label>Owl post</TextField.Label>
        <TextField.Input
          icon={IconCheck}
          endIcon={IconCheck}
          prefix='https://'
          suffix='.example.com'
          endSlot={<Button size='small'>Send</Button>}
        />
      </TextField>
    ))
    const input = getByLabelText('Owl post')

    expect(getByText('https://')).toBeInTheDocument()
    expect(getByText('.example.com')).toBeInTheDocument()
    expect(container.querySelectorAll('svg')).toHaveLength(2)
    expect(container.querySelector('button')).toHaveTextContent('Send')
    for (const attribute of ['icon', 'endIcon', 'startSlot', 'endSlot', 'prefix', 'suffix']) {
      expect(input).not.toHaveAttribute(attribute)
    }
  })

  test('focuses the input from a click on its box', async () => {
    const { getByLabelText } = render(() => (
      <TextField>
        <TextField.Label>Spell</TextField.Label>
        <TextField.Input icon={IconCheck} />
      </TextField>
    ))
    const input = getByLabelText('Spell')

    await userEvent.click(input.parentElement!)

    expect(input).toHaveFocus()
  })

  test('typing reports the value and a controlled change shows in the input without a diagnostic', async () => {
    const onChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const [value, setValue] = createSignal('Harry')
        const { getByLabelText } = render(() => (
          <TextField
            value={value()}
            onChange={(next) => {
              onChange(next)
              setValue(next)
            }}
          >
            <TextField.Label>Wizard</TextField.Label>
            <TextField.Input />
          </TextField>
        ))
        const input = getByLabelText('Wizard') as HTMLInputElement

        await userEvent.type(input, ' Potter')
        expect(onChange).toHaveBeenLastCalledWith('Harry Potter')

        setValue('Hermione')
        flush()
        expect(input.value).toBe('Hermione')
      },
      { scenario: 'text-field-controlled' }
    )

    expectNoDiagnostics(artifact)
  })
})

describe('TextField.TextArea', () => {
  test('is a multiline textbox of three rows that can grow with its content', async () => {
    const { getByLabelText } = render(() => (
      <TextField>
        <TextField.Label>Letter</TextField.Label>
        <TextField.TextArea autoResize />
      </TextField>
    ))
    const area = getByLabelText('Letter') as HTMLTextAreaElement
    const before = area.getBoundingClientRect().height

    expect(area.rows).toBe(3)
    await userEvent.type(area, 'Dear Harry,{Enter}{Enter}{Enter}{Enter}{Enter}We are pleased')

    expect(area.getBoundingClientRect().height).toBeGreaterThan(before)
    expect(getComputedStyle(area).resize).toBe('none')
  })
})
