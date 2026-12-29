import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { colors, shadow } from '#/styles/colors.css.ts'
import { Popover } from './popover'
import type { PopoverContentProps, PopoverProps } from './popover'

function Archive(
  props: Pick<PopoverProps, 'open' | 'defaultOpen' | 'onOpenChange' | 'modal' | 'position'> &
    Pick<PopoverContentProps, 'padding' | 'width'>
) {
  return (
    <Popover
      open={props.open}
      defaultOpen={props.defaultOpen}
      onOpenChange={props.onOpenChange}
      modal={props.modal}
      position={props.position}
    >
      <Popover.Trigger>Open the archive</Popover.Trigger>
      <Popover.Content padding={props.padding} width={props.width}>
        <Popover.Title>Vatican Secret Archives</Popover.Title>
        <Popover.Description>Robert Langdon reads the Diagramma.</Popover.Description>
        <Popover.CloseButton />
      </Popover.Content>
    </Popover>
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

describe('Popover Component', () => {
  test('the trigger is a button that opens a dialog named by its title', async () => {
    const onOpenChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole } = render(() => <Archive onOpenChange={onOpenChange} />)
        const trigger = getByRole('button', { name: 'Open the archive' })

        expect(trigger).toHaveAttribute('aria-haspopup', 'dialog')
        expect(trigger).toHaveAttribute('aria-expanded', 'false')
        expect(panel().query()).toBeNull()

        await userEvent.click(trigger)
        expect(onOpenChange).toHaveBeenLastCalledWith(true)
        const dialog = page.getByRole('dialog', { name: 'Vatican Secret Archives' }).element()
        expect(dialog).toHaveAccessibleDescription('Robert Langdon reads the Diagramma.')
        expect(trigger).toHaveAttribute('aria-expanded', 'true')
        for (const attribute of ['position', 'padding', 'width', 'elevation', 'borderRadius']) {
          expect(dialog).not.toHaveAttribute(attribute)
        }
      },
      { scenario: 'popover-click' }
    )

    expectNoDiagnostics(artifact)
  })

  test('opening moves focus inside, Tab stays inside, and Escape gives focus back to the trigger', async () => {
    const { getByRole } = render(() => <Archive />)
    const trigger = getByRole('button', { name: 'Open the archive' })

    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    const dialog = await panel().findElement()
    await expect.poll(() => dialog.contains(document.activeElement)).toBe(true)
    await userEvent.tab()
    await userEvent.tab()
    expect(dialog.contains(document.activeElement)).toBe(true)

    await userEvent.keyboard('{Escape}')
    expect(panel().query()).not.toBeNull()
    await expect.poll(() => panel().query()).toBeNull()
    await expect.poll(() => document.activeElement).toBe(trigger)
  })

  test('a non-modal popover moves focus inside and leaves the page available', async () => {
    const { getByRole } = render(() => <Archive modal={false} />)

    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    const dialog = await panel().findElement()

    await expect.poll(() => dialog.contains(document.activeElement)).toBe(true)
    expect(getByRole('button', { name: 'Open the archive' })).not.toHaveAttribute('aria-hidden')
  })

  test('the close button, named by Kobalte, closes it', async () => {
    render(() => <Archive defaultOpen />)

    await userEvent.click(page.getByRole('button', { name: 'Dismiss' }))

    await expect.poll(() => panel().query()).toBeNull()
  })

  test('an outside press closes it', async () => {
    const { getByText } = render(() => (
      <>
        <button type='button'>Elsewhere</button>
        <Archive defaultOpen />
      </>
    ))

    await userEvent.click(getByText('Elsewhere'), { force: true })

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

  test('the position puts the panel on that side of the trigger', async () => {
    const { getByText } = render(() => (
      <div style={{ 'padding-block': '12rem', 'padding-inline': '8rem' }}>
        <Archive position='top' defaultOpen />
      </div>
    ))

    await expect
      .poll(() => {
        const box = panel().element().getBoundingClientRect()
        const trigger = getByText('Open the archive').getBoundingClientRect()
        return box.bottom <= trigger.top
      })
      .toBe(true)
  })

  test('the panel is an overlay surface with the overlay shadow, and padding and width are set', async () => {
    render(() => <Archive defaultOpen padding={6} width='20rem' />)
    const dialog = await panel().findElement()
    const style = getComputedStyle(dialog)

    expect(style.backgroundColor).toBe(
      resolved('backgroundColor', colors.background.elevationOverlay)
    )
    expect(style.boxShadow).toBe(resolved('boxShadow', shadow.overlay))
    expect(style.paddingTop).toBe('24px')
    await expect.poll(() => dialog.getBoundingClientRect().width).toBe(320)
  })

  test('opening plays an animation', async () => {
    render(() => <Archive defaultOpen />)
    const dialog = await panel().findElement()

    expect(getComputedStyle(dialog).animationName).toContain('popover_open')
  })
})
