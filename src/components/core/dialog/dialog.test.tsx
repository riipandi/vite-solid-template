import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { colors, shadow } from '#/styles/colors.css.ts'
import { Dialog } from './dialog'
import type { DialogContentProps, DialogProps } from './dialog'

function Archive(
  props: Pick<DialogProps, 'open' | 'defaultOpen' | 'onOpenChange'> &
    Pick<DialogContentProps, 'size' | 'padding'>
) {
  return (
    <Dialog open={props.open} defaultOpen={props.defaultOpen} onOpenChange={props.onOpenChange}>
      <Dialog.Trigger>Open the archive</Dialog.Trigger>
      <Dialog.Content size={props.size} padding={props.padding}>
        <Dialog.Title>Vatican Secret Archives</Dialog.Title>
        <Dialog.Description>Robert Langdon reads the Diagramma.</Dialog.Description>
        <input aria-label='Catalogue number' />
        <Dialog.CloseButton />
      </Dialog.Content>
    </Dialog>
  )
}

/** The panel is portaled to the body, outside the render container, so it is found on the page. */
const panel = () => page.getByRole('dialog')

/** The value a token resolves to as a computed style, for a property. */
function resolved(property: 'backgroundColor' | 'boxShadow', token: string) {
  const probe = document.createElement('div')
  probe.style[property] = token
  document.body.append(probe)
  const value = getComputedStyle(probe)[property]
  probe.remove()
  return value
}

describe('Dialog Component', () => {
  test('the trigger opens a modal dialog named and described by its parts', async () => {
    const onOpenChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole } = render(() => <Archive onOpenChange={onOpenChange} />)
        const trigger = getByRole('button', { name: 'Open the archive' })

        expect(trigger).toHaveAttribute('aria-haspopup', 'dialog')
        expect(panel().query()).toBeNull()

        await userEvent.click(trigger)
        expect(onOpenChange).toHaveBeenLastCalledWith(true)
        const dialog = page.getByRole('dialog', { name: 'Vatican Secret Archives' }).element()
        expect(dialog).toHaveAccessibleDescription('Robert Langdon reads the Diagramma.')
        for (const attribute of ['size', 'padding']) expect(dialog).not.toHaveAttribute(attribute)
      },
      { scenario: 'dialog-click' }
    )

    expectNoDiagnostics(artifact)
  })

  test('focus moves inside, Tab stays inside, and Escape closes it and returns focus to the trigger', async () => {
    const { getByRole } = render(() => <Archive />)
    const trigger = getByRole('button', { name: 'Open the archive' })

    await userEvent.click(trigger)
    const dialog = await panel().findElement()
    await expect.poll(() => dialog.contains(document.activeElement)).toBe(true)
    for (let press = 0; press < 5; press += 1) {
      await userEvent.tab()
      expect(dialog.contains(document.activeElement)).toBe(true)
    }

    await userEvent.keyboard('{Escape}')
    await expect.poll(() => panel().query()).toBeNull()
    await expect.poll(() => document.activeElement).toBe(trigger)
  })

  test('the page behind does not scroll while it is open, and scrolls again after', async () => {
    const before = getComputedStyle(document.documentElement).overflow
    render(() => <Archive />)

    await userEvent.click(page.getByRole('button', { name: 'Open the archive' }))
    const dialog = await panel().findElement()
    await expect.poll(() => dialog.contains(document.activeElement)).toBe(true)
    expect(getComputedStyle(document.documentElement).overflow).toBe('hidden')

    await userEvent.keyboard('{Escape}')
    await expect.poll(() => panel().query()).toBeNull()
    await expect.poll(() => getComputedStyle(document.documentElement).overflow).toBe(before)
  })

  test('a press on the backdrop closes it', async () => {
    render(() => <Archive defaultOpen />)
    await panel().findElement()

    await userEvent.click(document.body, { position: { x: 4, y: 4 } })

    await expect.poll(() => panel().query()).toBeNull()
  })

  test('the close button, named by Kobalte, closes it', async () => {
    render(() => <Archive defaultOpen />)

    await userEvent.click(page.getByRole('button', { name: 'Dismiss' }))

    await expect.poll(() => panel().query()).toBeNull()
  })

  test('a controlled open state shows and hides it', async () => {
    const [open, setOpen] = createSignal(false)
    render(() => <Archive open={open()} onOpenChange={setOpen} />)

    expect(panel().query()).toBeNull()
    setOpen(true)
    flush()
    await expect.element(panel()).toBeInTheDocument()
    setOpen(false)
    flush()
    await expect.poll(() => panel().query()).toBeNull()
  })

  test('the panel is an overlay surface with its padding and width set, and never wider than the window', async () => {
    render(() => <Archive defaultOpen padding={6} size='40rem' />)
    const dialog = await panel().findElement()
    const style = getComputedStyle(dialog)

    expect(style.backgroundColor).toBe(
      resolved('backgroundColor', colors.background.elevationOverlay)
    )
    expect(style.boxShadow).toBe(resolved('boxShadow', shadow.overlay))
    expect(style.paddingTop).toBe('24px')
    expect(dialog.getBoundingClientRect().width).toBeLessThanOrEqual(window.innerWidth)
  })

  test('a panel wider than the window shrinks to fit inside its margin', async () => {
    render(() => <Archive defaultOpen size='200rem' />)
    const dialog = await panel().findElement()

    expect(dialog.getBoundingClientRect().width).toBe(window.innerWidth - 32)
  })

  test('opening plays an animation', async () => {
    render(() => <Archive defaultOpen />)
    const dialog = await panel().findElement()

    expect(getComputedStyle(dialog).animationName).toContain('dialog_rise')
  })
})
