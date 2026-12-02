import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { describe, expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { colors } from '#/styles/colors.css.ts'
import { Button } from '../button'
import { Tooltip } from './tooltip'
import type { TooltipProps } from './tooltip'

function Vault(props: TooltipProps) {
  return (
    <Tooltip {...props}>
      <Tooltip.Trigger as={Button} variant='outline'>
        Gringotts
      </Tooltip.Trigger>
      <Tooltip.Content>Vault 713</Tooltip.Content>
    </Tooltip>
  )
}

/** The bubble is portaled to the body, outside the render container, so it is found on the page. */
const bubble = () => page.getByRole('tooltip')

describe('Tooltip Component', () => {
  test('hovering the trigger opens a tooltip after the delay, and leaving closes it', async () => {
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole } = render(() => <Vault />)
        const trigger = getByRole('button', { name: 'Gringotts' })

        await userEvent.hover(trigger)
        expect(bubble().query()).toBeNull()
        const tooltip = await bubble().findElement({ timeout: 2000 })
        expect(tooltip).toHaveTextContent('Vault 713')
        expect(trigger).toHaveAccessibleDescription('Vault 713')
        expect(tooltip).not.toHaveAttribute('position')

        await userEvent.unhover(trigger)
        await expect.poll(() => bubble().query(), { timeout: 2000 }).toBeNull()
      },
      { scenario: 'tooltip-hover' }
    )

    expectNoDiagnostics(artifact)
  })

  test('keyboard focus opens it at once and Escape closes it', async () => {
    const { getByRole } = render(() => <Vault />)

    await userEvent.tab()
    expect(getByRole('button', { name: 'Gringotts' })).toHaveFocus()
    await expect.element(bubble()).toHaveTextContent('Vault 713')

    await userEvent.keyboard('{Escape}')
    await expect.poll(() => bubble().query()).toBeNull()
  })

  test('a touch does not open it', async () => {
    const { getByRole } = render(() => <Vault />)
    const trigger = getByRole('button', { name: 'Gringotts' })

    trigger.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'touch' }))
    await new Promise((resolve) => setTimeout(resolve, 800))

    expect(bubble().query()).toBeNull()
  })

  test('the bubble is drawn in the other colour mode', async () => {
    render(() => <Vault defaultOpen />)
    const probe = document.createElement('div')
    probe.style.backgroundColor = colors.background.elevationOverlay
    document.body.append(probe)
    const pageFill = getComputedStyle(probe).backgroundColor
    probe.remove()

    const tooltip = await bubble().findElement()

    expect(getComputedStyle(tooltip).backgroundColor).not.toBe(pageFill)
  })

  test('the position puts the bubble on that side of the trigger', async () => {
    const { getByRole } = render(() => (
      <div style={{ 'padding-block': '8rem', 'padding-inline': '8rem' }}>
        <Vault position='top' defaultOpen />
      </div>
    ))

    await expect
      .poll(() => {
        const box = bubble().element().getBoundingClientRect()
        const trigger = getByRole('button', { name: 'Gringotts' }).getBoundingClientRect()
        return box.bottom <= trigger.top
      })
      .toBe(true)
  })
})
