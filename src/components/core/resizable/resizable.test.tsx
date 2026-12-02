import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'
import { Resizable } from './resizable'

function Layout(props: { direction?: 'row' | 'column'; variant?: 'bordered' | 'borderless' }) {
  return (
    <div style={{ width: '400px', height: '300px', display: 'flex' }}>
      <Resizable direction={props.direction} variant={props.variant} style={{ flex: 1 }}>
        <Resizable.Panel initialSize={0.5} minSize={0.2}>
          Library
        </Resizable.Panel>
        <Resizable.Handle aria-label='Resize library' />
        <Resizable.Panel initialSize={0.5} minSize={0.2}>
          Archive
        </Resizable.Panel>
      </Resizable>
    </div>
  )
}

describe('Resizable Component', () => {
  test('puts a separator between two panels and does not leak its props', () => {
    const { getByRole, getByText } = render(() => <Layout variant='borderless' />)
    const handle = getByRole('separator', { name: 'Resize library' })
    const root = getByText('Library').parentElement!

    expect(handle).toHaveAttribute('aria-orientation', 'horizontal')
    expect(root).toHaveAttribute('data-variant', 'borderless')
    for (const attribute of ['direction', 'variant']) expect(root).not.toHaveAttribute(attribute)
  })

  test('lays panels out in a row or a column by direction', () => {
    const { container } = render(() => (
      <>
        <Layout />
        <Layout direction='column' />
      </>
    ))
    const [row, column] = Array.from(container.querySelectorAll('[data-kb-resizable-root]'))

    expect(getComputedStyle(row!).flexDirection).toBe('row')
    expect(getComputedStyle(column!).flexDirection).toBe('column')
  })

  test('draws a one pixel line for bordered and nothing until active for borderless', () => {
    const { getAllByRole } = render(() => (
      <>
        <Layout />
        <Layout variant='borderless' />
      </>
    ))
    const [bordered, borderless] = getAllByRole('separator')

    expect(getComputedStyle(bordered!, '::after').width).toBe('1px')
    expect(getComputedStyle(borderless!, '::after').opacity).toBe('0')
    expect(getComputedStyle(borderless!, '::after').width).toBe('4px')
  })

  test('arrow keys move the handle and the panels follow without a diagnostic', async () => {
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole, getByText } = render(() => <Layout />)
        const handle = getByRole('separator')
        const library = getByText('Library')
        const before = library.getBoundingClientRect().width

        handle.focus()
        await userEvent.keyboard('{ArrowRight}')
        flush()

        expect(library.getBoundingClientRect().width).toBeGreaterThan(before)
        expect(getComputedStyle(handle, '::after').backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
      },
      { scenario: 'resizable-keyboard' }
    )

    /** Kobalte's Resizable reads its merged props inside an effect callback; every other code fails. */
    expectNoDiagnostics(artifact, { allow: ['STRICT_READ_UNTRACKED'] })
  })
})
