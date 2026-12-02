import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { describe, expect, test, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { ContextMenu } from './context-menu'
import type { ContextMenuProps } from './context-menu'

function Chamber(
  props: Pick<ContextMenuProps, 'onOpenChange' | 'size'> & { onSelect?: () => void }
) {
  return (
    <ContextMenu onOpenChange={props.onOpenChange} size={props.size}>
      <ContextMenu.Trigger
        data-testid='area'
        style={{ width: '300px', height: '200px', border: '1px dashed' }}
      >
        Right-click the Chamber of Secrets
      </ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Item onSelect={props.onSelect}>Speak Parseltongue</ContextMenu.Item>
        <ContextMenu.Item disabled>Wake the basilisk</ContextMenu.Item>
        <ContextMenu.Separator />
        <ContextMenu.CheckboxItem>Show the map</ContextMenu.CheckboxItem>
        <ContextMenu.Sub>
          <ContextMenu.SubTrigger>Students</ContextMenu.SubTrigger>
          <ContextMenu.SubContent>
            <ContextMenu.Item>Harry Potter</ContextMenu.Item>
            <ContextMenu.Item>Hermione Granger</ContextMenu.Item>
          </ContextMenu.SubContent>
        </ContextMenu.Sub>
      </ContextMenu.Content>
    </ContextMenu>
  )
}

/** The panel is portaled to the body, outside the render container, so it is found on the page. */
const menu = () => page.getByRole('menu')
const area = () => page.getByTestId('area')

describe('ContextMenu Component', () => {
  test('a right click opens a menu of rows at the pointer, and nothing else does', async () => {
    const onOpenChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        render(() => <Chamber onOpenChange={onOpenChange} />)

        await userEvent.click(area())
        expect(menu().query()).toBeNull()

        await userEvent.click(area(), { button: 'right', position: { x: 40, y: 30 } })
        const list = await menu().findElement()
        expect(onOpenChange).toHaveBeenLastCalledWith(true)
        const box = area().element().getBoundingClientRect()
        const panel = list.getBoundingClientRect()
        expect(panel.left).toBeGreaterThan(box.left + 30)
        expect(panel.top).toBeGreaterThan(box.top + 20)
        expect(page.getByRole('menuitem', { name: 'Speak Parseltongue' }).query()).not.toBeNull()
        expect(page.getByRole('menuitem', { name: 'Wake the basilisk' }).element()).toHaveAttribute(
          'aria-disabled',
          'true'
        )
        expect(page.getByRole('menuitem', { name: 'Students' }).query()).not.toBeNull()
        expect(area().element()).not.toHaveAttribute('size')
      },
      { scenario: 'context-menu-open' }
    )

    expectNoDiagnostics(artifact, { allow: ['EFFECT_WRITES_OWN_SOURCE'] })
  })

  test('the arrow keys move through the rows, Enter activates and closes, and Escape closes', async () => {
    const onSelect = vi.fn()
    render(() => <Chamber onSelect={onSelect} />)

    await userEvent.click(area(), { button: 'right' })
    await menu().findElement()
    await userEvent.keyboard('{ArrowDown}')
    await expect.element(page.getByRole('menuitem', { name: 'Speak Parseltongue' })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect.element(page.getByRole('menuitemcheckbox', { name: 'Show the map' })).toHaveFocus()
    await userEvent.keyboard('{Home}{Enter}')
    expect(onSelect).toHaveBeenCalledOnce()
    await expect.poll(() => menu().query()).toBeNull()

    await userEvent.click(area(), { button: 'right' })
    await menu().findElement()
    await userEvent.keyboard('{Escape}')
    await expect.poll(() => menu().query()).toBeNull()
  })

  test('a sub-menu opens with ArrowRight and closes with ArrowLeft', async () => {
    render(() => <Chamber />)

    await userEvent.click(area(), { button: 'right' })
    await menu().findElement()
    await userEvent.keyboard('{End}')
    await expect.element(page.getByRole('menuitem', { name: 'Students' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect.element(page.getByRole('menuitem', { name: 'Harry Potter' })).toHaveFocus()
    expect(page.getByRole('menu').elements()).toHaveLength(2)

    await userEvent.keyboard('{ArrowLeft}')
    await expect.poll(() => page.getByRole('menu').elements().length).toBe(1)
  })
})
