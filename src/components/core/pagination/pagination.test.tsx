import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { colors } from '#/styles/colors.css.ts'
import { Pagination } from './pagination'

describe('Pagination Component', () => {
  test('is a nav of page buttons with the current one marked, and a disabled previous button on page 1', () => {
    const { getByRole, getAllByRole } = render(() => (
      <Pagination count={5} previousAriaLabel='Previous owl' nextAriaLabel='Next owl' />
    ))

    expect(getByRole('navigation')).toBeInTheDocument()
    expect(
      getAllByRole('button').map(
        (button) => button.getAttribute('aria-label') ?? button.textContent
      )
    ).toEqual(['Previous owl', '1', '2', '3', '4', '5', 'Next owl'])
    expect(getByRole('button', { name: '1' })).toHaveAttribute('aria-current', 'page')
    expect(getByRole('button', { name: 'Previous owl' })).toBeDisabled()
    expect(getByRole('button', { name: 'Next owl' })).toBeEnabled()
  })

  test('clicking a page, next, and previous move the current page and report it', async () => {
    const onPageChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole } = render(() => <Pagination count={5} onPageChange={onPageChange} />)

        await userEvent.click(getByRole('button', { name: '3' }))
        expect(onPageChange).toHaveBeenLastCalledWith(3)
        expect(getByRole('button', { name: '3' })).toHaveAttribute('aria-current', 'page')

        await userEvent.click(getByRole('button', { name: 'Next page' }))
        expect(getByRole('button', { name: '4' })).toHaveAttribute('aria-current', 'page')
        await userEvent.click(getByRole('button', { name: 'Previous page' }))
        await userEvent.click(getByRole('button', { name: 'Previous page' }))
        expect(getByRole('button', { name: '2' })).toHaveAttribute('aria-current', 'page')
      },
      { scenario: 'pagination-click' }
    )

    expectNoDiagnostics(artifact)
  })

  test('Tab reaches the buttons and Enter or Space press them', async () => {
    const { getByRole } = render(() => <Pagination count={4} />)

    await userEvent.tab()
    expect(getByRole('button', { name: '1' })).toHaveFocus()
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    expect(getByRole('button', { name: '2' })).toHaveAttribute('aria-current', 'page')
    await userEvent.tab()
    await userEvent.keyboard(' ')
    expect(getByRole('button', { name: '3' })).toHaveAttribute('aria-current', 'page')
  })

  test('a long list shows ellipses and the current page is a solid primary button', () => {
    const { container, getByRole } = render(() => <Pagination count={20} defaultPage={10} />)
    const probe = document.createElement('div')
    probe.style.backgroundColor = colors.background.primary
    document.body.append(probe)

    expect(container.textContent).toContain('...')
    expect(getByRole('button', { name: '10' })).toHaveAttribute('aria-current', 'page')
    expect(getComputedStyle(getByRole('button', { name: '10' })).backgroundColor).toBe(
      getComputedStyle(probe).backgroundColor
    )
    expect(getByRole('button', { name: '1' })).toBeInTheDocument()
    expect(getByRole('button', { name: '20' })).toBeInTheDocument()
    probe.remove()
  })

  test('pageAriaLabel names each page and a controlled page shows without a diagnostic', async () => {
    const { artifact } = await captureArtifact(
      async () => {
        const [page, setPage] = createSignal(1)
        const { getByRole } = render(() => (
          <Pagination
            count={6}
            page={page()}
            onPageChange={setPage}
            pageAriaLabel={(n) => `Chapter ${n}`}
          />
        ))

        setPage(4)
        flush()
        expect(getByRole('button', { name: 'Chapter 4' })).toHaveAttribute('aria-current', 'page')
      },
      { scenario: 'pagination-controlled' }
    )

    expectNoDiagnostics(artifact)
  })
})
