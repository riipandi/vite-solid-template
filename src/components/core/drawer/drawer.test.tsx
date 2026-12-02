import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { describe, expect, test, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { Drawer } from './drawer'
import type { DrawerContentProps, DrawerProps } from './drawer'

function Library(
  props: Pick<DrawerProps, 'defaultOpen' | 'onOpenChange' | 'position'> &
    Pick<DrawerContentProps, 'size' | 'padding'>
) {
  return (
    <Drawer
      defaultOpen={props.defaultOpen}
      onOpenChange={props.onOpenChange}
      position={props.position}
    >
      <Drawer.Trigger>Open the library</Drawer.Trigger>
      <Drawer.Content size={props.size} padding={props.padding}>
        <Drawer.Title>Hogwarts library</Drawer.Title>
        <Drawer.Description>
          Hermione Granger returns the Restricted Section pass.
        </Drawer.Description>
        <input aria-label='Book title' />
        <Drawer.CloseButton />
      </Drawer.Content>
    </Drawer>
  )
}

/** The panel is portaled to the body, outside the render container, so it is found on the page. */
const panel = () => page.getByRole('dialog')

describe('Drawer Component', () => {
  test('the trigger opens a modal dialog named and described by its parts', async () => {
    const onOpenChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole } = render(() => <Library onOpenChange={onOpenChange} />)

        await userEvent.click(getByRole('button', { name: 'Open the library' }))
        const dialog = await page.getByRole('dialog', { name: 'Hogwarts library' }).findElement()
        expect(onOpenChange).toHaveBeenLastCalledWith(true)
        expect(dialog).toHaveAccessibleDescription(
          'Hermione Granger returns the Restricted Section pass.'
        )
        for (const attribute of ['position', 'size', 'padding', 'side']) {
          expect(dialog).not.toHaveAttribute(attribute)
        }
      },
      { scenario: 'drawer-click' }
    )

    expectNoDiagnostics(artifact)
  })

  test('the position picks the edge: end is the right, start the left, bottom and top span the width', async () => {
    const edges = {
      end: (box: DOMRect) => box.right === window.innerWidth,
      start: (box: DOMRect) => box.left === 0,
      bottom: (box: DOMRect) =>
        box.bottom === window.innerHeight && box.width === window.innerWidth,
      top: (box: DOMRect) => box.top === 0 && box.width === window.innerWidth
    } as const

    for (const [position, onEdge] of Object.entries(edges)) {
      const view = render(() => <Library defaultOpen position={position as keyof typeof edges} />)
      const dialog = await panel().findElement()

      await expect.poll(() => onEdge(dialog.getBoundingClientRect())).toBe(true)
      view.unmount()
    }
  })

  test('size is the width of a side panel and the height of a top or bottom panel', async () => {
    const side = render(() => <Library defaultOpen size='20rem' />)
    await expect.poll(() => panel().element().getBoundingClientRect().width).toBe(320)
    side.unmount()

    render(() => <Library defaultOpen position='bottom' size='12rem' />)
    await expect.poll(() => panel().element().getBoundingClientRect().height).toBe(192)
  })

  test('focus moves inside, Tab stays inside, and Escape closes it and returns focus to the trigger', async () => {
    const { getByRole } = render(() => <Library />)
    const trigger = getByRole('button', { name: 'Open the library' })

    await userEvent.click(trigger)
    const dialog = await panel().findElement()
    await expect.poll(() => dialog.contains(document.activeElement)).toBe(true)
    for (let press = 0; press < 5; press += 1) {
      await userEvent.tab()
      expect(dialog.contains(document.activeElement)).toBe(true)
    }

    await userEvent.keyboard('{Escape}')
    await expect.poll(() => panel().query(), { timeout: 2000 }).toBeNull()
    await expect.poll(() => document.activeElement).toBe(trigger)
  })

  test('the page behind does not scroll while it is open, and scrolls again after', async () => {
    const before = getComputedStyle(document.documentElement).overflow
    render(() => <Library />)

    await userEvent.click(page.getByRole('button', { name: 'Open the library' }))
    const dialog = await panel().findElement()
    await expect.poll(() => dialog.contains(document.activeElement)).toBe(true)
    expect(getComputedStyle(document.documentElement).overflow).toBe('hidden')

    await userEvent.keyboard('{Escape}')
    await expect.poll(() => panel().query(), { timeout: 2000 }).toBeNull()
    await expect.poll(() => getComputedStyle(document.documentElement).overflow).toBe(before)
  })

  test('closing slides the panel out before it unmounts', async () => {
    render(() => <Library defaultOpen />)
    const dialog = await panel().findElement()
    await expect
      .poll(
        () =>
          dialog.hasAttribute('data-opening') ||
          dialog.getBoundingClientRect().right <= window.innerWidth
      )
      .toBe(true)

    await userEvent.keyboard('{Escape}')

    await expect.poll(() => dialog.hasAttribute('data-closing')).toBe(true)
    await expect.poll(() => panel().query(), { timeout: 2000 }).toBeNull()
  })

  test('a press on the backdrop closes it', async () => {
    render(() => <Library defaultOpen />)
    await panel().findElement()

    await userEvent.click(document.body, { position: { x: 4, y: 4 } })

    await expect.poll(() => panel().query(), { timeout: 2000 }).toBeNull()
  })

  test('the close button, named by Kobalte, closes it', async () => {
    render(() => <Library defaultOpen />)

    await userEvent.click(page.getByRole('button', { name: 'Dismiss' }))

    await expect.poll(() => panel().query(), { timeout: 2000 }).toBeNull()
  })
})
