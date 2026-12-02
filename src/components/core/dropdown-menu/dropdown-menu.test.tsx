import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import IconBook from '~icons/keyline-icons/book'
import { colors, shadow } from '#/styles/colors.css.ts'
import { DropdownMenu } from './dropdown-menu'
import type { DropdownMenuProps } from './dropdown-menu'

function Louvre(
  props: Pick<DropdownMenuProps, 'open' | 'defaultOpen' | 'onOpenChange' | 'size' | 'position'> & {
    onSelect?: () => void
  }
) {
  const [vault, setVault] = createSignal(false)
  const [house, setHouse] = createSignal('gryffindor')

  return (
    <DropdownMenu
      open={props.open}
      defaultOpen={props.defaultOpen}
      onOpenChange={props.onOpenChange}
      size={props.size}
      position={props.position}
    >
      <DropdownMenu.Trigger>Open the Louvre</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item icon={IconBook} endSlot='Ctrl K' onSelect={props.onSelect}>
          Read the Da Vinci Code
        </DropdownMenu.Item>
        <DropdownMenu.Item>Follow the Rose Line</DropdownMenu.Item>
        <DropdownMenu.Item disabled>Open the cryptex</DropdownMenu.Item>
        <DropdownMenu.Item color='critical'>Burn the diary</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.CheckboxItem checked={vault()} onChange={setVault}>
          Show the vault
        </DropdownMenu.CheckboxItem>
        <DropdownMenu.Group>
          <DropdownMenu.GroupLabel>Houses</DropdownMenu.GroupLabel>
          <DropdownMenu.RadioGroup value={house()} onChange={setHouse}>
            <DropdownMenu.RadioItem value='gryffindor'>Gryffindor</DropdownMenu.RadioItem>
            <DropdownMenu.RadioItem value='ravenclaw'>Ravenclaw</DropdownMenu.RadioItem>
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Group>
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger>Characters</DropdownMenu.SubTrigger>
          <DropdownMenu.SubContent>
            <DropdownMenu.Item>Robert Langdon</DropdownMenu.Item>
            <DropdownMenu.Item>Sophie Neveu</DropdownMenu.Item>
          </DropdownMenu.SubContent>
        </DropdownMenu.Sub>
      </DropdownMenu.Content>
    </DropdownMenu>
  )
}

/** The panel is portaled to the body, outside the render container, so it is found on the page. */
const menu = () => page.getByRole('menu')

/** The value a token resolves to as a computed style, for a property. */
function resolved(property: 'backgroundColor' | 'boxShadow', token: string) {
  const probe = document.createElement('div')
  probe.style[property] = token
  document.body.append(probe)
  const value = getComputedStyle(probe)[property]
  probe.remove()
  return value
}

describe('DropdownMenu Component', () => {
  test('the trigger is a button that opens a menu of named rows', async () => {
    const onOpenChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole } = render(() => <Louvre onOpenChange={onOpenChange} />)
        const trigger = getByRole('button', { name: 'Open the Louvre' })

        expect(trigger).toHaveAttribute('aria-haspopup', 'true')
        expect(menu().query()).toBeNull()

        await userEvent.click(trigger)
        expect(onOpenChange).toHaveBeenLastCalledWith(true)
        const list = await menu().findElement()
        expect(list).toHaveAccessibleName('Open the Louvre')
        const row = page.getByRole('menuitem', { name: /Read the Da Vinci Code/ }).element()
        for (const attribute of ['icon', 'endslot', 'color', 'size', 'position']) {
          expect(row).not.toHaveAttribute(attribute)
        }
        expect(page.getByRole('menuitem', { name: 'Open the cryptex' }).element()).toHaveAttribute(
          'aria-disabled',
          'true'
        )
        expect(
          page.getByRole('menuitemcheckbox', { name: 'Show the vault' }).query()
        ).not.toBeNull()
        expect(page.getByRole('menuitemradio', { name: 'Gryffindor' }).query()).not.toBeNull()
        expect(page.getByRole('group', { name: 'Houses' }).query()).not.toBeNull()
        expect(page.getByRole('menuitem', { name: 'Characters' }).element()).toHaveAttribute(
          'aria-haspopup',
          'true'
        )

        expect(trigger).toHaveAttribute('tabindex', '-1')
        await userEvent.keyboard('{Escape}')
        await expect.poll(() => menu().query()).toBeNull()
        expect(trigger).not.toHaveAttribute('tabindex')
        expect(onOpenChange).toHaveBeenLastCalledWith(false)
      },
      { scenario: 'dropdown-menu-click' }
    )

    expectNoDiagnostics(artifact, { allow: ['EFFECT_WRITES_OWN_SOURCE'] })
  })

  test('ArrowDown on the trigger opens it, the arrows, Home, End, and typeahead move the highlight, and Enter activates and returns focus', async () => {
    const onSelect = vi.fn()
    const { getByRole } = render(() => <Louvre onSelect={onSelect} />)
    const trigger = getByRole('button', { name: 'Open the Louvre' })
    const highlighted = () =>
      document.querySelector('[role^="menuitem"][data-highlighted]')?.textContent

    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}')
    await expect.poll(highlighted).toContain('Read the Da Vinci Code')
    await expect
      .element(page.getByRole('menuitem', { name: /Read the Da Vinci Code/ }))
      .toHaveFocus()

    await userEvent.keyboard('{ArrowDown}')
    await expect.poll(highlighted).toBe('Follow the Rose Line')

    await userEvent.keyboard('{End}')
    await expect.poll(highlighted).toContain('Characters')

    await userEvent.keyboard('{Home}')
    await expect.poll(highlighted).toContain('Read the Da Vinci Code')

    await userEvent.keyboard('b')
    await expect.poll(highlighted).toBe('Burn the diary')

    await userEvent.keyboard('{ArrowUp}')
    await expect.poll(highlighted).toBe('Follow the Rose Line')

    await userEvent.keyboard('{Home}{Enter}')
    expect(onSelect).toHaveBeenCalledOnce()
    await expect.poll(() => menu().query()).toBeNull()
    await expect.poll(() => document.activeElement).toBe(trigger)
  })

  test('Enter on the row a keyboard open highlighted activates it at once', async () => {
    const onSelect = vi.fn()
    const { getByRole } = render(() => <Louvre onSelect={onSelect} />)
    const trigger = getByRole('button', { name: 'Open the Louvre' })

    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}')
    await expect
      .element(page.getByRole('menuitem', { name: /Read the Da Vinci Code/ }))
      .toHaveFocus()
    await userEvent.keyboard('{Enter}')

    expect(onSelect).toHaveBeenCalledOnce()
    await expect.poll(() => document.activeElement).toBe(trigger)
  })

  test('a click opens it and the arrow keys then move into the rows', async () => {
    const { getByRole } = render(() => <Louvre />)

    await userEvent.click(getByRole('button', { name: 'Open the Louvre' }))
    await menu().findElement()
    await userEvent.keyboard('{ArrowDown}')

    await expect
      .element(page.getByRole('menuitem', { name: /Read the Da Vinci Code/ }))
      .toHaveFocus()
  })

  test('Space opens it too, and Escape closes it with focus back on the trigger', async () => {
    const { getByRole } = render(() => <Louvre />)
    const trigger = getByRole('button', { name: 'Open the Louvre' })

    await userEvent.tab()
    await userEvent.keyboard(' ')
    await menu().findElement()

    await userEvent.keyboard('{Escape}')
    await expect.poll(() => menu().query()).toBeNull()
    await expect.poll(() => document.activeElement).toBe(trigger)
  })

  test('ArrowRight opens a sub-menu and ArrowLeft closes only it; Escape inside it closes every menu', async () => {
    const { getByRole } = render(() => <Louvre />)
    const trigger = getByRole('button', { name: 'Open the Louvre' })
    const characters = () => page.getByRole('menuitem', { name: 'Characters' })

    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}')
    await expect
      .element(page.getByRole('menuitem', { name: /Read the Da Vinci Code/ }))
      .toHaveFocus()
    await userEvent.keyboard('{End}')
    await expect.element(characters()).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect.element(page.getByRole('menuitem', { name: 'Robert Langdon' })).toHaveFocus()
    expect(page.getByRole('menu').elements()).toHaveLength(2)

    await userEvent.keyboard('{ArrowLeft}')
    await expect.poll(() => page.getByRole('menu').elements().length).toBe(1)
    await expect.element(characters()).toHaveFocus()

    await userEvent.keyboard('{ArrowRight}')
    await expect.element(page.getByRole('menuitem', { name: 'Robert Langdon' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect.poll(() => menu().query()).toBeNull()
    await expect.poll(() => document.activeElement).toBe(trigger)
  })

  test('a checkbox row toggles and a radio row moves the choice, and the menu stays open', async () => {
    render(() => <Louvre defaultOpen />)
    const vault = page.getByRole('menuitemcheckbox', { name: 'Show the vault' })
    await expect.element(vault).toHaveAttribute('aria-checked', 'false')

    await userEvent.click(vault)
    await expect.element(vault).toHaveAttribute('aria-checked', 'true')

    const ravenclaw = page.getByRole('menuitemradio', { name: 'Ravenclaw' })
    await userEvent.click(ravenclaw)
    await expect.element(ravenclaw).toHaveAttribute('aria-checked', 'true')
    await expect
      .element(page.getByRole('menuitemradio', { name: 'Gryffindor' }))
      .toHaveAttribute('aria-checked', 'false')
    expect(menu().query()).not.toBeNull()
  })

  test('the panel is an overlay surface and a critical row takes the critical colour when highlighted', async () => {
    render(() => <Louvre defaultOpen />)
    const list = await menu().findElement()
    const style = getComputedStyle(list)

    expect(style.backgroundColor).toBe(
      resolved('backgroundColor', colors.background.elevationOverlay)
    )
    expect(style.boxShadow).toBe(resolved('boxShadow', shadow.overlay))

    await userEvent.hover(page.getByRole('menuitem', { name: 'Burn the diary' }))
    const critical = page.getByRole('menuitem', { name: 'Burn the diary' }).element()
    await expect
      .poll(() => getComputedStyle(critical).backgroundColor)
      .toBe(resolved('backgroundColor', colors.background.criticalFaded))
  })

  test('the row size sets its height, and opening plays an animation', async () => {
    const heights = { small: 0, medium: 0, large: 0 }
    for (const size of ['small', 'medium', 'large'] as const) {
      const { unmount } = render(() => <Louvre defaultOpen size={size} />)
      const row = await page.getByRole('menuitem', { name: 'Follow the Rose Line' }).findElement()
      heights[size] = row.getBoundingClientRect().height
      expect(getComputedStyle(await menu().findElement()).animationName).toContain('open')
      unmount()
      await expect.poll(() => menu().query()).toBeNull()
    }

    expect(heights.small).toBeLessThan(heights.medium)
    expect(heights.medium).toBeLessThan(heights.large)
  })

  test('a controlled open state shows and hides it', async () => {
    const [open, setOpen] = createSignal(false)
    render(() => <Louvre open={open()} onOpenChange={setOpen} />)

    setOpen(true)
    flush()
    await expect.element(menu()).toBeInTheDocument()
    setOpen(false)
    flush()
    await expect.poll(() => menu().query()).toBeNull()
  })
})
