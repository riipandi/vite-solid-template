import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { Collapsible } from './collapsible'
import type { CollapsibleProps } from './collapsible'

function Vault(props: CollapsibleProps & { triggerDisabled?: boolean }) {
  return (
    <Collapsible {...props}>
      <Collapsible.Trigger>Open the vault</Collapsible.Trigger>
      <Collapsible.Content>Galleons, sickles, and a dragon.</Collapsible.Content>
    </Collapsible>
  )
}

describe('Collapsible Component', () => {
  test('the trigger is a button that shows and hides the content', async () => {
    const onOpenChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole, queryByText } = render(() => <Vault onOpenChange={onOpenChange} />)
        const trigger = getByRole('button', { name: 'Open the vault' })

        expect(trigger).toHaveAttribute('aria-expanded', 'false')
        expect(queryByText('Galleons, sickles, and a dragon.')).toBeNull()

        await userEvent.click(trigger)
        expect(onOpenChange).toHaveBeenLastCalledWith(true)
        expect(trigger).toHaveAttribute('aria-expanded', 'true')
        const content = queryByText('Galleons, sickles, and a dragon.')!
        expect(content).toBeInTheDocument()
        expect(trigger).toHaveAttribute('aria-controls')
        await expect.poll(() => getComputedStyle(content).opacity).toBe('1')

        await userEvent.click(trigger)
        expect(trigger).toHaveAttribute('aria-expanded', 'false')
        await expect.poll(() => queryByText('Galleons, sickles, and a dragon.')).toBeNull()
      },
      { scenario: 'collapsible-click' }
    )

    expectNoDiagnostics(artifact)
  })

  test('Space and Enter toggle it from the keyboard', async () => {
    const { getByRole } = render(() => <Vault />)
    const trigger = getByRole('button', { name: 'Open the vault' })

    await userEvent.tab()
    expect(trigger).toHaveFocus()
    await userEvent.keyboard(' ')
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await userEvent.keyboard('{Enter}')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  test('the content animates its height and fade when it opens after the first render', async () => {
    const { getByRole, getByText } = render(() => <Vault />)

    await userEvent.click(getByRole('button'))
    const content = getByText('Galleons, sickles, and a dragon.')

    expect(getComputedStyle(content).animationName).toContain('collapsible_open')
    expect(getComputedStyle(content).overflow).toBe('hidden')
  })

  test('a controlled open state shows without a diagnostic', async () => {
    const { artifact } = await captureArtifact(
      async () => {
        const [open, setOpen] = createSignal(false)
        const { getByText, queryByText } = render(() => (
          <Vault open={open()} onOpenChange={setOpen} />
        ))

        expect(queryByText('Galleons, sickles, and a dragon.')).toBeNull()
        setOpen(true)
        flush()
        expect(getByText('Galleons, sickles, and a dragon.')).toBeInTheDocument()
      },
      { scenario: 'collapsible-controlled' }
    )

    expectNoDiagnostics(artifact)
  })

  test('a disabled collapsible cannot be opened', async () => {
    const { getByRole } = render(() => <Vault disabled />)

    expect(getByRole('button')).toBeDisabled()
  })
})
