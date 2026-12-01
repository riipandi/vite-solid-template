import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import IconCheck from '~icons/keyline-icons/check'
import { Badge } from './badge'

describe('Badge Component', () => {
  test('is a status with its text, without leaking visual props', () => {
    const { getByRole } = render(() => (
      <Badge variant='faded' color='positive' size='large' rounded highlighted>
        Gryffindor
      </Badge>
    ))
    const badge = getByRole('status')

    expect(badge).toHaveTextContent('Gryffindor')
    for (const attribute of ['variant', 'color', 'size', 'rounded', 'highlighted']) {
      expect(badge).not.toHaveAttribute(attribute)
    }
  })

  test('solid and faded take different colours, and a size changes the height', () => {
    const { getByText } = render(() => (
      <>
        <Badge color='critical'>Solid</Badge>
        <Badge color='critical' variant='faded'>
          Faded
        </Badge>
        <Badge size='small'>Small</Badge>
        <Badge size='large'>Large</Badge>
      </>
    ))
    const box = (text: string) => getByText(text).closest('[role=status]')!

    expect(getComputedStyle(box('Solid')).backgroundColor).not.toBe(
      getComputedStyle(box('Faded')).backgroundColor
    )
    expect(box('Large').getBoundingClientRect().height).toBeGreaterThan(
      box('Small').getBoundingClientRect().height
    )
  })

  test('collapses to a dot when it has no content', () => {
    const { getByRole } = render(() => <Badge aria-label='3 unread owls' />)
    const dot = getByRole('status', { name: '3 unread owls' })

    expect(dot.getBoundingClientRect().width).toBe(12)
    expect(dot.getBoundingClientRect().height).toBe(12)
  })

  test('draws a glyph at the start and the end, hidden from assistive technology', () => {
    const { container } = render(() => (
      <Badge icon={IconCheck} endIcon={IconCheck}>
        Verified
      </Badge>
    ))

    expect(container.querySelectorAll('[role=status] svg')).toHaveLength(2)
    expect(container.querySelector('[role=status] span[aria-hidden=true]')).not.toBeNull()
  })

  test('dismisses through a named button without a diagnostic', async () => {
    const onDismiss = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const [label, setLabel] = createSignal('Order of the Phoenix')
        const { getByRole } = render(() => (
          <Badge onDismiss={onDismiss} dismissAriaLabel='Dismiss Order of the Phoenix'>
            {label()}
          </Badge>
        ))

        await userEvent.click(getByRole('button', { name: 'Dismiss Order of the Phoenix' }))
        expect(onDismiss).toHaveBeenCalledTimes(1)

        setLabel("Dumbledore's Army")
        flush()
        expect(getByRole('status')).toHaveTextContent("Dumbledore's Army")
      },
      { scenario: 'badge-dismiss' }
    )

    expectNoDiagnostics(artifact)
  })
})
