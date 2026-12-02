import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, test } from 'vitest'
import { Progress } from './progress'

describe('Progress Component', () => {
  test('is a progressbar with its value and range, without leaking visual props', () => {
    const { getByRole } = render(() => (
      <Progress
        aria-label='Decoding the cryptex'
        value={40}
        minValue={0}
        maxValue={80}
        size='small'
        color='positive'
      />
    ))
    const bar = getByRole('progressbar', { name: 'Decoding the cryptex' })

    expect(bar).toHaveAttribute('aria-valuenow', '40')
    expect(bar).toHaveAttribute('aria-valuemax', '80')
    for (const attribute of ['size', 'color']) expect(bar).not.toHaveAttribute(attribute)
  })

  test('fills the track to the value and follows a change without a diagnostic', async () => {
    const { artifact } = await captureArtifact(
      () => {
        const [value, setValue] = createSignal(25)
        const { getByRole } = render(() => (
          <div style={{ width: '200px' }}>
            <Progress aria-label='Climbing the Astronomy Tower' value={value()} />
          </div>
        ))
        const bar = getByRole('progressbar')
        const fill = bar.firstElementChild!.firstElementChild!

        expect(fill.getBoundingClientRect().width).toBe(50)
        setValue(100)
        flush()
        expect(bar).toHaveAttribute('data-progress', 'complete')
      },
      { scenario: 'progress-value' }
    )

    expectNoDiagnostics(artifact)
  })

  test('sizes the bar and colours the fill by role', () => {
    const { getAllByRole } = render(() => (
      <>
        <Progress aria-label='a' value={50} size='small' color='critical' />
        <Progress aria-label='b' value={50} size='medium' color='positive' />
      </>
    ))
    const [small, medium] = getAllByRole('progressbar')
    const fillColor = (bar: HTMLElement) =>
      getComputedStyle(bar.firstElementChild!.firstElementChild!).backgroundColor

    expect(small!.getBoundingClientRect().height).toBe(4)
    expect(medium!.getBoundingClientRect().height).toBe(8)
    expect(fillColor(small!)).not.toBe(fillColor(medium!))
  })

  test('indeterminate has no value and keeps a moving bar', () => {
    const { getByRole } = render(() => <Progress aria-label='Summoning' indeterminate />)
    const bar = getByRole('progressbar')

    expect(bar).not.toHaveAttribute('aria-valuenow')
    expect(bar).toHaveAttribute('data-indeterminate')
  })
})
