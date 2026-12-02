import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { afterEach, describe, expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import IconCheck from '~icons/keyline-icons/check'
import { colors } from '#/styles/colors.css.ts'
import { Button } from '../button'
import { Toast, toaster } from './toast'
import type { ToastPosition, ToastProps } from './toast'

afterEach(() => toaster.clear())

/** Toasts are portaled to the body, outside the render container, so they are found on the page. */
const toast = () => page.getByRole('status')

function show(props: Partial<ToastProps> = {}) {
  return toaster.show((shown) => (
    <Toast {...shown} title='Owl post' persistent {...props}>
      Hedwig delivered your Hogwarts letter.
    </Toast>
  ))
}

/** The value a colour token resolves to as a computed background. */
function resolved(token: string) {
  const probe = document.createElement('div')
  probe.style.backgroundColor = token
  document.body.append(probe)
  const value = getComputedStyle(probe).backgroundColor
  probe.remove()
  return value
}

describe('Toast Component', () => {
  test('the region is a labelled landmark and a shown toast is a live status named by its title', async () => {
    const { artifact } = await captureArtifact(
      async () => {
        render(() => <Toast.Region />)
        expect(
          page.getByRole('region', { name: 'Notifications (alt+T)' }).element()
        ).toBeInTheDocument()

        show()
        const status = await toast().findElement()
        expect(status).toHaveAttribute('aria-live', 'assertive')
        expect(status).toHaveAccessibleName('Owl post')
        expect(status).toHaveAccessibleDescription('Hedwig delivered your Hogwarts letter.')
        for (const attribute of ['color', 'icon', 'title', 'actionsSlot', 'closeAriaLabel']) {
          expect(status).not.toHaveAttribute(attribute)
        }
        expect(status.closest('[role="region"]')).not.toBeNull()
      },
      { scenario: 'toast-show' }
    )

    expectNoDiagnostics(artifact)
  })

  test('a low priority toast is announced politely', async () => {
    render(() => <Toast.Region />)

    show({ priority: 'low' })

    await expect.element(toast()).toHaveAttribute('aria-live', 'polite')
  })

  test('the close button, named "Close", removes the toast', async () => {
    render(() => <Toast.Region />)
    show()
    await toast().findElement()

    await userEvent.click(page.getByRole('button', { name: 'Close' }))

    await expect.poll(() => toast().query()).toBeNull()
  })

  test('Alt + T moves focus to the toast list', async () => {
    render(() => <Toast.Region />)
    show()
    await toast().findElement()

    await userEvent.keyboard('{Alt>}{KeyT}{/Alt}')

    await expect
      .poll(() => page.getByRole('region').element().contains(document.activeElement))
      .toBe(true)
  })

  test('Escape on a focused toast closes it', async () => {
    render(() => <Toast.Region />)
    show()
    const status = await toast().findElement()

    status.focus()
    await userEvent.keyboard('{Escape}')

    await expect.poll(() => toast().query()).toBeNull()
  })

  test('a toast goes by itself after its duration', async () => {
    render(() => <Toast.Region />)

    show({ persistent: false, duration: 150 })
    await toast().findElement()

    await expect.poll(() => toast().query(), { timeout: 2000 }).toBeNull()
  })

  test('the icon, the actions, and the colour are drawn', async () => {
    render(() => <Toast.Region />)

    show({
      color: 'critical',
      icon: IconCheck,
      actionsSlot: (
        <Button size='small' variant='ghost' color='inherit'>
          Undo
        </Button>
      )
    })
    const status = await toast().findElement()

    expect(status.querySelector('svg')).not.toBeNull()
    expect(page.getByRole('button', { name: 'Undo' }).element()).toBeInTheDocument()
    expect(getComputedStyle(status).backgroundColor).toBe(resolved(colors.background.critical))
  })

  test('a neutral toast is an overlay panel', async () => {
    render(() => <Toast.Region />)

    show()
    const status = await toast().findElement()

    expect(getComputedStyle(status).backgroundColor).toBe(
      resolved(colors.background.elevationOverlay)
    )
  })

  test('the position puts the region at that corner', async () => {
    const places: Record<string, (box: DOMRect) => boolean> = {
      'bottom-end': (box) => box.right === window.innerWidth && box.bottom === window.innerHeight,
      'top-start': (box) => box.left === 0 && box.top === 0,
      top: (box) => Math.abs(box.left + box.width / 2 - window.innerWidth / 2) < 1 && box.top === 0
    }

    for (const [position, atPlace] of Object.entries(places)) {
      const view = render(() => <Toast.Region position={position as ToastPosition} />)
      show()
      await toast().findElement()
      const region = page.getByRole('region').element()

      expect(atPlace(region.getBoundingClientRect())).toBe(true)
      toaster.clear()
      view.unmount()
    }
  })

  test('toasts stack with the newest nearest the edge', async () => {
    render(() => <Toast.Region position='top' />)

    show({ title: 'First owl' })
    show({ title: 'Second owl' })
    await expect.poll(() => page.getByRole('status').elements().length).toBe(2)
    const [first, second] = page
      .getByRole('status')
      .elements()
      .map((element) => element.getBoundingClientRect().top)

    expect(second ?? 0).toBeLessThan(first ?? 0)
  })
})
