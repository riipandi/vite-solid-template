import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush, For } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import IconStar from '~icons/keyline-icons/star'
import { colors } from '#/styles/colors.css.ts'
import { Button } from '../button'
import { ToggleButton } from './toggle-button'

function resolved(token: string) {
  const probe = document.createElement('div')
  probe.style.backgroundColor = token
  document.body.append(probe)
  const value = getComputedStyle(probe).backgroundColor
  probe.remove()
  return value
}

describe('ToggleButton Component', () => {
  test('is a button with aria-pressed that follows its state', async () => {
    const onChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole } = render(() => (
          <ToggleButton onChange={onChange} variant='outline' size='large' rounded>
            Marauder's Map
          </ToggleButton>
        ))
        const button = getByRole('button', { name: "Marauder's Map" })

        expect(button).toHaveAttribute('aria-pressed', 'false')
        expect(button).not.toHaveAttribute('data-pressed')
        for (const attribute of ['variant', 'size', 'rounded']) {
          expect(button).not.toHaveAttribute(attribute)
        }

        await userEvent.click(button)
        expect(onChange).toHaveBeenLastCalledWith(true)
        expect(button).toHaveAttribute('aria-pressed', 'true')
        expect(button).toHaveAttribute('data-pressed')

        await userEvent.click(button)
        expect(button).toHaveAttribute('aria-pressed', 'false')
      },
      { scenario: 'toggle-button-click' }
    )

    expectNoDiagnostics(artifact)
  })

  test('Space and Enter toggle it from the keyboard', async () => {
    const { getByRole } = render(() => <ToggleButton>Lumos</ToggleButton>)
    const button = getByRole('button', { name: 'Lumos' })

    await userEvent.tab()
    expect(button).toHaveFocus()
    await userEvent.keyboard(' ')
    expect(button).toHaveAttribute('aria-pressed', 'true')
    await userEvent.keyboard('{Enter}')
    expect(button).toHaveAttribute('aria-pressed', 'false')
  })

  test('a controlled value shows without a diagnostic and a render-prop child reads the state', async () => {
    const { artifact } = await captureArtifact(
      async () => {
        const [pressed, setPressed] = createSignal(false)
        const { getByRole } = render(() => (
          <ToggleButton pressed={pressed()} onChange={setPressed}>
            {(state) => (state.pressed() ? 'Nox' : 'Lumos')}
          </ToggleButton>
        ))

        expect(getByRole('button')).toHaveTextContent('Lumos')
        setPressed(true)
        flush()
        expect(getByRole('button')).toHaveTextContent('Nox')
        expect(getByRole('button')).toHaveAttribute('aria-pressed', 'true')
      },
      { scenario: 'toggle-button-controlled' }
    )

    expectNoDiagnostics(artifact)
  })

  test('pressed takes a stronger fill than resting, in every variant', () => {
    const variants = ['solid', 'outline', 'ghost'] as const
    const { getAllByRole } = render(() => (
      <For each={variants}>
        {(variant) => (
          <>
            <ToggleButton variant={variant}>{`${variant} off`}</ToggleButton>
            <ToggleButton variant={variant} defaultPressed>{`${variant} on`}</ToggleButton>
          </>
        )}
      </For>
    ))
    const buttons = getAllByRole('button')

    for (let i = 0; i < buttons.length; i += 2) {
      expect(getComputedStyle(buttons[i + 1]!).backgroundColor).not.toBe(
        getComputedStyle(buttons[i]!).backgroundColor
      )
    }
    expect(getComputedStyle(buttons[1]!).backgroundColor).toBe(
      resolved(colors.background.neutralHighlighted)
    )
  })

  test('an icon-only toggle is named by aria-label and a disabled one cannot be pressed', async () => {
    const { getByRole } = render(() => (
      <>
        <ToggleButton icon={IconStar} aria-label='Favourite' />
        <ToggleButton disabled>Sealed</ToggleButton>
      </>
    ))

    await userEvent.click(getByRole('button', { name: 'Favourite' }))
    expect(getByRole('button', { name: 'Favourite' })).toHaveAttribute('aria-pressed', 'true')
    expect(getByRole('button', { name: 'Sealed' })).toBeDisabled()
    expect(getByRole('button', { name: 'Sealed' })).toHaveAttribute('aria-pressed', 'false')
  })

  test('takes the height of a Button of the same size', () => {
    const { getByRole } = render(() => (
      <>
        <ToggleButton size='large'>Toggle</ToggleButton>
        <Button size='large'>Button</Button>
      </>
    ))

    expect(getByRole('button', { name: 'Toggle' }).getBoundingClientRect().height).toBe(
      getByRole('button', { name: 'Button' }).getBoundingClientRect().height
    )
  })
})
