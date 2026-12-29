import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush, For } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import IconStar from '~icons/keyline-icons/star'
import { Button } from '#/components/core/button'
import { colors } from '#/styles/colors.css.ts'
import { NumberField } from './number-field'

const sizes = ['small', 'medium', 'large', 'xlarge'] as const

function Owls(props: { invalid?: boolean }) {
  return (
    <NumberField
      defaultValue={3}
      minValue={0}
      maxValue={10}
      largeStep={5}
      validationState={props.invalid ? 'invalid' : 'valid'}
    >
      <NumberField.Label>Owls to send</NumberField.Label>
      <NumberField.Input />
      <NumberField.Description>The owlery holds ten.</NumberField.Description>
      <NumberField.ErrorMessage>Too many owls for the owlery.</NumberField.ErrorMessage>
    </NumberField>
  )
}

describe('NumberField Component', () => {
  test('is a spinbutton named by its label and described, with the error only when invalid', () => {
    const { getByRole, queryByText, unmount } = render(() => <Owls />)
    const input = getByRole('spinbutton', { name: 'Owls to send' })

    expect(input).toHaveAccessibleDescription('The owlery holds ten.')
    expect(input).toHaveAttribute('aria-valuenow', '3')
    expect(input).toHaveAttribute('aria-valuemin', '0')
    expect(input).toHaveAttribute('aria-valuemax', '10')
    expect(queryByText('Too many owls for the owlery.')).toBeNull()
    unmount()

    const invalid = render(() => <Owls invalid />)

    expect(invalid.getByRole('spinbutton')).toBeInvalid()
    expect(invalid.getByRole('spinbutton')).toHaveAccessibleDescription(/Too many owls/)
  })

  test('a later controlled rawValue updates the field', async () => {
    const [raw, setRaw] = createSignal(3)
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole } = render(() => (
          <NumberField
            rawValue={raw()}
            minValue={0}
            maxValue={10}
            formatOptions={{ style: 'decimal' }}
          >
            <NumberField.Label>Owls</NumberField.Label>
            <NumberField.Input />
          </NumberField>
        ))
        const input = getByRole('spinbutton', { name: 'Owls' })

        expect(input).toHaveAttribute('aria-valuenow', '3')
        setRaw(7)
        flush()
        expect(input).toHaveAttribute('aria-valuenow', '7')
      },
      { scenario: 'number-field-raw-value' }
    )

    expectNoDiagnostics(artifact)
  })

  test('the arrow keys step, PageUp and PageDown take the large step, Home and End jump to the limits', async () => {
    const onRawValueChange = vi.fn()
    const { getByRole } = render(() => (
      <NumberField
        defaultValue={3}
        minValue={0}
        maxValue={10}
        largeStep={5}
        onRawValueChange={onRawValueChange}
      >
        <NumberField.Label>Owls</NumberField.Label>
        <NumberField.Input />
      </NumberField>
    ))
    const input = getByRole('spinbutton', { name: 'Owls' })

    await userEvent.tab()
    expect(input).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    expect(input).toHaveAttribute('aria-valuenow', '4')
    await userEvent.keyboard('{ArrowDown}{ArrowDown}')
    expect(input).toHaveAttribute('aria-valuenow', '2')
    /** Kobalte snaps a page step to a multiple of the large step: 2 goes to 5, not 7. */
    await userEvent.keyboard('{PageUp}')
    expect(input).toHaveAttribute('aria-valuenow', '5')
    await userEvent.keyboard('{PageDown}')
    expect(input).toHaveAttribute('aria-valuenow', '0')
    await userEvent.keyboard('{End}')
    expect(input).toHaveAttribute('aria-valuenow', '10')
    expect(onRawValueChange).toHaveBeenLastCalledWith(10)
    await userEvent.keyboard('{Home}')
    expect(input).toHaveAttribute('aria-valuenow', '0')
  })

  test('the steppers are named buttons outside the tab order that step the value and stop at the limits', async () => {
    const { getByRole, getAllByRole } = render(() => (
      <NumberField
        defaultValue={9}
        minValue={0}
        maxValue={10}
        incrementAriaLabel='One more owl'
        decrementAriaLabel='One fewer owl'
      >
        <NumberField.Label>Owls</NumberField.Label>
        <NumberField.Input />
      </NumberField>
    ))
    const input = getByRole('spinbutton', { name: 'Owls' })
    const more = getByRole('button', { name: 'One more owl' })
    const fewer = getByRole('button', { name: 'One fewer owl' })

    expect(getAllByRole('button').every((button) => button.tabIndex === -1)).toBe(true)
    await userEvent.click(more)
    expect(input).toHaveAttribute('aria-valuenow', '10')
    expect(more).toBeDisabled()
    expect(input).toHaveFocus()
    await userEvent.click(fewer)
    expect(input).toHaveAttribute('aria-valuenow', '9')
    expect(more).toBeEnabled()
  })

  test('a field and a Button of every size are one height and the value stays clear of the steppers', () => {
    const { container } = render(() => (
      <For each={sizes}>
        {(size) => (
          <div>
            <NumberField size={size}>
              <NumberField.Input aria-label={size} />
            </NumberField>
            <Button size={size}>Alohomora</Button>
          </div>
        )}
      </For>
    ))

    for (const row of Array.from(container.children)) {
      const input = row.querySelector('input')!
      const box = input.parentElement!
      const steppers = row.querySelector('button')!.parentElement!

      expect(box.getBoundingClientRect().height).toBe(
        row.querySelector('[class*="button"]')!.getBoundingClientRect().height
      )
      expect(input.getBoundingClientRect().right).toBeLessThanOrEqual(
        steppers.getBoundingClientRect().left
      )
    }
  })

  test('an invalid field shows the critical border and a disabled one disables the steppers', () => {
    const reference = document.createElement('div')
    reference.style.color = colors.border.critical
    document.body.append(reference)
    const { getByLabelText, getAllByRole } = render(() => (
      <>
        <NumberField validationState='invalid'>
          <NumberField.Label>Invalid</NumberField.Label>
          <NumberField.Input />
        </NumberField>
        <NumberField disabled>
          <NumberField.Label>Disabled</NumberField.Label>
          <NumberField.Input />
        </NumberField>
      </>
    ))

    expect(getComputedStyle(getByLabelText('Invalid').parentElement!).borderTopColor).toBe(
      getComputedStyle(reference).color
    )
    expect(getByLabelText('Disabled')).toBeDisabled()
    expect(
      getAllByRole('button')
        .slice(2)
        .every((button) => (button as HTMLButtonElement).disabled)
    ).toBe(true)
    reference.remove()
  })

  test('draws a glyph, a slot, and affixes without leaking props to the input', () => {
    const { getByLabelText, getByText } = render(() => (
      <NumberField size='large' variant='faded'>
        <NumberField.Label>Galleons</NumberField.Label>
        <NumberField.Input icon={IconStar} startSlot={<b>G</b>} prefix='~' suffix='each' />
      </NumberField>
    ))
    const input = getByLabelText('Galleons')

    expect(getByText('~')).toBeInTheDocument()
    expect(getByText('each')).toBeInTheDocument()
    for (const attribute of ['icon', 'startSlot', 'prefix', 'suffix', 'size', 'variant']) {
      expect(input).not.toHaveAttribute(attribute)
    }
  })

  test('a controlled value and a currency format show without a diagnostic', async () => {
    const onRawValueChange = vi.fn()
    const onChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const [value, setValue] = createSignal<string | number>('4')
        const { getByRole } = render(() => (
          <NumberField
            value={value()}
            onChange={(next) => {
              onChange(next)
              setValue(next)
            }}
            onRawValueChange={onRawValueChange}
            formatOptions={{ style: 'currency', currency: 'USD' }}
          >
            <NumberField.Label>Price of a wand</NumberField.Label>
            <NumberField.Input />
          </NumberField>
        ))
        const input = getByRole('spinbutton') as HTMLInputElement

        expect(input.value).toBe('$4.00')
        setValue('7')
        flush()
        await vi.waitFor(() => expect(input.value).toBe('$7.00'))
        await userEvent.click(getByRole('button', { name: 'Increase' }))
        expect(onChange).toHaveBeenLastCalledWith('$8.00')
        expect(input.value).toBe('$8.00')
        expect(onRawValueChange).toHaveBeenCalled()
      },
      { scenario: 'number-field-controlled' }
    )

    expectNoDiagnostics(artifact)
  })

  test('the hidden input carries the raw value into a form', () => {
    const { container } = render(() => (
      <form>
        <NumberField name='owls' defaultValue={4}>
          <NumberField.Label>Owls</NumberField.Label>
          <NumberField.HiddenInput />
          <NumberField.Input />
        </NumberField>
      </form>
    ))

    expect(new FormData(container.querySelector('form')!).get('owls')).toBe('4')
  })
})
