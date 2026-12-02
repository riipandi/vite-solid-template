import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush, For } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { Button } from '#/components/core/button'
import { OtpField } from './otp-field'
import type { OtpFieldProps } from './otp-field'

const sizes = ['small', 'medium', 'large', 'xlarge'] as const

function Code(props: Omit<OtpFieldProps, 'maxLength'>) {
  return (
    <OtpField maxLength={4} {...props}>
      <OtpField.Label>Vault code</OtpField.Label>
      <OtpField.Input />
      <OtpField.Description>Four digits from Gringotts.</OtpField.Description>
      <OtpField.ErrorMessage>The goblins refuse that code.</OtpField.ErrorMessage>
    </OtpField>
  )
}

describe('OtpField Component', () => {
  test('is one labelled input with a hidden cell per character', () => {
    const { getByRole, container } = render(() => <Code />)
    const input = getByRole('textbox', { name: 'Vault code' })
    const cells = container.querySelectorAll('[aria-hidden=true]')

    expect(input).toHaveAttribute('autocomplete', 'one-time-code')
    expect(input).toHaveAttribute('inputmode', 'numeric')
    expect(input).toHaveAccessibleDescription('Four digits from Gringotts.')
    expect(cells).toHaveLength(4)
    for (const attribute of ['size', 'variant', 'mode'])
      expect(input).not.toHaveAttribute(attribute)
  })

  test('typing fills the cells in order and reports the finished code once', async () => {
    const onComplete = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole, container } = render(() => <Code onComplete={onComplete} />)
        const cells = () => Array.from(container.querySelectorAll('[aria-hidden=true]'))

        await userEvent.type(getByRole('textbox'), '137')
        expect(cells().map((cell) => cell.textContent)).toEqual(['1', '3', '7', ''])
        expect(onComplete).not.toHaveBeenCalled()

        await userEvent.type(getByRole('textbox'), '9')
        expect(onComplete).toHaveBeenCalledExactlyOnceWith('1379')
      },
      { scenario: 'otp-field-typing' }
    )

    expectNoDiagnostics(artifact)
  })

  test('numeric mode drops letters and alphabetic mode drops digits', async () => {
    const { getAllByRole } = render(() => (
      <>
        <Code mode='numeric' aria-label='numeric' />
        <Code mode='alphabetic' aria-label='alphabetic' />
      </>
    ))
    const [numeric, alphabetic] = getAllByRole('textbox') as HTMLInputElement[]

    await userEvent.type(numeric!, 'a1')
    await userEvent.type(alphabetic!, 'a1')

    expect(numeric!.value).toBe('1')
    expect(alphabetic!.value).toBe('a')
  })

  test('a cell is as tall as a Button of its size', () => {
    const { container } = render(() => (
      <>
        <For each={sizes}>
          {(size) => (
            <div>
              <Code size={size} />
              <Button size={size}>Alohomora</Button>
            </div>
          )}
        </For>
      </>
    ))

    for (const row of Array.from(container.children)) {
      const cell = row.querySelector('[aria-hidden=true]')!
      const button = row.querySelector('button')!

      expect(cell.getBoundingClientRect().height).toBe(button.getBoundingClientRect().height)
    }
  })

  test('shows the error message and the critical border only when invalid, and follows a controlled value', () => {
    const [value, setValue] = createSignal('12')
    const { getByRole, queryByText, container } = render(() => (
      <Code value={value()} validationState='invalid' />
    ))
    const cell = container.querySelector('[aria-hidden=true]')!

    expect(getByRole('textbox')).toBeInvalid()
    expect(queryByText('The goblins refuse that code.')).not.toBeNull()
    expect(getComputedStyle(cell).borderTopColor).not.toBe(
      getComputedStyle(document.body).borderTopColor
    )

    setValue('1234')
    flush()
    expect(container.querySelectorAll('[aria-hidden=true]')[3]).toHaveTextContent('4')
  })
})
