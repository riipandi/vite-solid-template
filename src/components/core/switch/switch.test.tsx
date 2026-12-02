import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush, For } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { colors } from '#/styles/colors.css.ts'
import { Switch } from './switch'
import type { SwitchProps } from './switch'

const sizes = ['small', 'medium', 'large'] as const

function Lamp(props: SwitchProps) {
  return (
    <Switch {...props}>
      <Switch.Input />
      <Switch.Control />
      <Switch.Label>Lumos</Switch.Label>
      <Switch.Description>Lights the tip of the wand.</Switch.Description>
      <Switch.ErrorMessage>The wand is out of power.</Switch.ErrorMessage>
    </Switch>
  )
}

/** The pill drawn after a switch's input. */
const pill = (input: Element) => input.nextElementSibling as HTMLElement

function resolved(token: string) {
  const probe = document.createElement('div')
  probe.style.backgroundColor = token
  document.body.append(probe)
  const value = getComputedStyle(probe).backgroundColor
  probe.remove()
  return value
}

describe('Switch Component', () => {
  test('is a switch named by its label and described by its description', () => {
    const { getByRole } = render(() => <Lamp size='large' reversed />)
    const input = getByRole('switch', { name: 'Lumos' })

    expect(input).toHaveAccessibleDescription('Lights the tip of the wand.')
    expect(input).not.toBeChecked()
    for (const attribute of ['size', 'reversed']) expect(input).not.toHaveAttribute(attribute)
  })

  test('Space toggles it, and clicking the pill or the label does too', async () => {
    const onChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole, getByText } = render(() => <Lamp onChange={onChange} />)
        const input = getByRole('switch')

        await userEvent.tab()
        expect(input).toHaveFocus()
        await userEvent.keyboard(' ')
        expect(onChange).toHaveBeenLastCalledWith(true)
        expect(input).toBeChecked()

        await userEvent.click(pill(input))
        expect(onChange).toHaveBeenLastCalledWith(false)

        await userEvent.click(getByText('Lumos'))
        expect(input).toBeChecked()
      },
      { scenario: 'switch-toggle' }
    )

    expectNoDiagnostics(artifact)
  })

  test('a controlled change shows in the input without a diagnostic', async () => {
    const { artifact } = await captureArtifact(
      async () => {
        const [checked, setChecked] = createSignal(false)
        const { getByRole } = render(() => <Lamp checked={checked()} onChange={setChecked} />)

        setChecked(true)
        flush()
        expect(getByRole('switch')).toBeChecked()
      },
      { scenario: 'switch-controlled' }
    )

    expectNoDiagnostics(artifact)
  })

  test('the pill has the size of its step and the checked one fills in primary', () => {
    const sizesInPx = { small: [24, 16], medium: [32, 20], large: [40, 24] }
    const { container, getByRole } = render(() => (
      <>
        <For each={sizes}>
          {(size) => (
            <Switch size={size} data-size={size}>
              <Switch.Input aria-label={size} />
              <Switch.Control />
            </Switch>
          )}
        </For>
        <Lamp defaultChecked />
      </>
    ))

    for (const size of sizes) {
      const rect = container
        .querySelector(`[data-size=${size}] input + div`)!
        .getBoundingClientRect()

      expect([rect.width, rect.height]).toEqual(sizesInPx[size])
    }
    expect(getComputedStyle(pill(getByRole('switch', { name: 'Lumos' }))).backgroundColor).toBe(
      resolved(colors.background.primary)
    )
  })

  test('the thumb slides to the end when checked, and a reversed switch puts the pill last', () => {
    const { getByRole } = render(() => (
      <>
        <Lamp defaultChecked />
        <Switch reversed>
          <Switch.Input />
          <Switch.Control />
          <Switch.Label>Nox</Switch.Label>
        </Switch>
      </>
    ))
    const control = pill(getByRole('switch', { name: 'Lumos' }))
    const thumb = control.firstElementChild!

    expect(thumb.getBoundingClientRect().right).toBeGreaterThan(
      control.getBoundingClientRect().right - 8
    )
    const reversed = pill(getByRole('switch', { name: 'Nox' }))
    expect(reversed.getBoundingClientRect().left).toBeGreaterThan(
      reversed.parentElement!.querySelector('label')!.getBoundingClientRect().left
    )
  })

  test('disabled blocks input and a checked disabled switch is not the plain primary', async () => {
    const { getByRole } = render(() => <Lamp disabled defaultChecked />)
    const input = getByRole('switch')

    expect(input).toBeDisabled()
    expect(getComputedStyle(pill(input)).cursor).toBe('not-allowed')
    expect(getComputedStyle(pill(input)).backgroundColor).not.toBe(
      resolved(colors.background.primary)
    )
    await userEvent.click(pill(input))
    expect(input).toBeChecked()
  })
})
