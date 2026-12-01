import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, test } from 'vitest'
import { Skeleton } from './skeleton'

describe('Skeleton Component', () => {
  test('is a group, as wide as its parent by default, without leaking props', () => {
    const { getByRole } = render(() => (
      <div style={{ width: '200px' }}>
        <Skeleton aria-label='Loading Hermione' borderRadius='large' />
      </div>
    ))
    const skeleton = getByRole('group', { name: 'Loading Hermione' })

    expect(skeleton.getBoundingClientRect().width).toBe(200)
    expect(skeleton).not.toHaveAttribute('borderRadius')
  })

  test('sizes from units or a CSS length and rounds from the radius token', () => {
    const { getAllByRole } = render(() => (
      <>
        <Skeleton aria-label='a' width={20} height={10} />
        <Skeleton aria-label='b' width='50px' height='30px' borderRadius='circular' />
      </>
    ))
    const [units, length] = getAllByRole('group')

    expect(getComputedStyle(units!).width).toBe('80px')
    expect(getComputedStyle(units!).height).toBe('40px')
    expect(getComputedStyle(length!).width).toBe('50px')
    expect(getComputedStyle(length!).borderTopLeftRadius).not.toBe(
      getComputedStyle(units!).borderTopLeftRadius
    )
  })

  test('pulses, and a size change does not report a diagnostic', async () => {
    const { artifact } = await captureArtifact(
      () => {
        const [height, setHeight] = createSignal(10)
        const { getByRole } = render(() => <Skeleton aria-label='Loading' height={height()} />)
        const skeleton = getByRole('group')

        expect(getComputedStyle(skeleton).animationName).not.toBe('none')
        setHeight(20)
        flush()
        expect(getComputedStyle(skeleton).height).toBe('80px')
      },
      { scenario: 'skeleton-height' }
    )

    expectNoDiagnostics(artifact)
  })
})
