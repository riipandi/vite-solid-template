import { captureArtifact, expectNoDiagnostics, expectRerunBudget } from '@solidjs/diagnostics'
import { render, fireEvent } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, test } from 'vitest'
import Counter from './Counter'

describe('Counter Component', () => {
  test('it increments on click', () => {
    const { getByRole } = render(() => <Counter />)
    const button = getByRole('button')
    expect(button).toHaveTextContent('Clicks: 0')
    fireEvent.click(button)
    // Solid batches DOM updates; flush() applies them synchronously.
    flush()
    expect(button).toHaveTextContent('Clicks: 1')
  })

  test('a click stays within the wrapped render budget and trips no diagnostic', async () => {
    // captureArtifact opens Solid's dev-mode channels around the scenario —
    // diagnostics (coded reactive anti-patterns) and attribution (which
    // scopes re-ran, and why) — and folds what they saw into one artifact.
    const { artifact } = await captureArtifact(
      () => {
        const { getByRole } = render(() => <Counter />)
        const button = getByRole('button')
        fireEvent.click(button)
        flush()
        expect(button).toHaveTextContent('Clicks: 1')
      },
      { scenario: 'counter-click' }
    )
    // Correctness gate: nothing fired. Each code maps to its repair in solid-js reactivity-diagnostics skill.
    expectNoDiagnostics(artifact)
    // Kobalte's primitive and wrapper add reactive forwarding scopes around the text update,
    // and Button resolves its children once through the `children` helper (one memo).
    expectRerunBudget(artifact, 4)
  })
})
