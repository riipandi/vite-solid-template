import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush, For } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { colors } from '#/styles/colors.css.ts'
import { Tabs } from './tabs'
import type { TabsProps } from './tabs'

const houses = [
  ['gryffindor', 'Gryffindor', 'Courage and chivalry.'],
  ['hufflepuff', 'Hufflepuff', 'Loyalty and patience.'],
  ['ravenclaw', 'Ravenclaw', 'Wit and learning.']
] as const

function Houses(props: Partial<TabsProps>) {
  return (
    <Tabs defaultValue='gryffindor' {...props}>
      <Tabs.List aria-label='Hogwarts houses'>
        <For each={houses}>
          {([value, title]) => <Tabs.Trigger value={value}>{title}</Tabs.Trigger>}
        </For>
      </Tabs.List>
      <For each={houses}>
        {([value, , text]) => <Tabs.Content value={value}>{text}</Tabs.Content>}
      </For>
    </Tabs>
  )
}

function resolved(token: string) {
  const probe = document.createElement('div')
  probe.style.backgroundColor = token
  document.body.append(probe)
  const value = getComputedStyle(probe).backgroundColor
  probe.remove()
  return value
}

describe('Tabs Component', () => {
  test('is a tablist of tabs, each controlling a panel, with the first selected', () => {
    const { getByRole, getAllByRole } = render(() => <Houses />)

    expect(getByRole('tablist', { name: 'Hogwarts houses' })).toHaveAttribute(
      'aria-orientation',
      'horizontal'
    )
    expect(getAllByRole('tab')).toHaveLength(3)
    expect(getByRole('tab', { name: 'Gryffindor' })).toHaveAttribute('aria-selected', 'true')
    expect(getByRole('tabpanel')).toHaveTextContent('Courage and chivalry.')
    for (const attribute of ['variant', 'size', 'direction', 'itemWidth']) {
      expect(getByRole('tablist')).not.toHaveAttribute(attribute)
    }
  })

  test('the arrow keys move to the next tab and select it, and Home and End jump to the ends', async () => {
    const onChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole } = render(() => <Houses onChange={onChange} />)

        await userEvent.tab()
        expect(getByRole('tab', { name: 'Gryffindor' })).toHaveFocus()
        await userEvent.keyboard('{ArrowRight}')
        expect(onChange).toHaveBeenLastCalledWith('hufflepuff')
        expect(getByRole('tab', { name: 'Hufflepuff' })).toHaveAttribute('aria-selected', 'true')
        expect(getByRole('tabpanel')).toHaveTextContent('Loyalty and patience.')

        await userEvent.keyboard('{End}')
        expect(getByRole('tab', { name: 'Ravenclaw' })).toHaveFocus()
        await userEvent.keyboard('{ArrowRight}')
        expect(getByRole('tab', { name: 'Gryffindor' })).toHaveFocus()
        await userEvent.keyboard('{ArrowLeft}')
        expect(getByRole('tab', { name: 'Ravenclaw' })).toHaveFocus()
        await userEvent.keyboard('{Home}')
        expect(getByRole('tab', { name: 'Gryffindor' })).toHaveAttribute('aria-selected', 'true')
      },
      { scenario: 'tabs-arrows' }
    )

    expectNoDiagnostics(artifact, { allow: ['EFFECT_RELAY_TEAR'] })
  })

  test('manual activation moves focus with the arrows and selects with Enter', async () => {
    const { getByRole } = render(() => <Houses activationMode='manual' />)

    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    expect(getByRole('tab', { name: 'Hufflepuff' })).toHaveFocus()
    expect(getByRole('tab', { name: 'Gryffindor' })).toHaveAttribute('aria-selected', 'true')
    await userEvent.keyboard('{Enter}')
    expect(getByRole('tab', { name: 'Hufflepuff' })).toHaveAttribute('aria-selected', 'true')
  })

  test('a column list is vertical and uses the up and down arrows', async () => {
    const { getByRole } = render(() => <Houses direction='column' />)

    expect(getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical')
    expect(getComputedStyle(getByRole('tablist')).flexDirection).toBe('column')
    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}')
    expect(getByRole('tab', { name: 'Hufflepuff' })).toHaveAttribute('aria-selected', 'true')
  })

  test('the indicator slides under the selected tab and is drawn per variant', async () => {
    const { getByRole, unmount } = render(() => <Houses />)
    const indicator = () => getByRole('tablist').firstElementChild as HTMLElement
    const underTab = async (name: string) => {
      const tab = getByRole('tab', { name })
      await expect
        .poll(() => Math.round(indicator().getBoundingClientRect().left))
        .toBe(Math.round(tab.getBoundingClientRect().left))
    }

    await underTab('Gryffindor')
    expect(getComputedStyle(indicator()).backgroundColor).toBe(resolved(colors.border.primary))
    expect(indicator().getBoundingClientRect().height).toBe(2)
    await userEvent.click(getByRole('tab', { name: 'Ravenclaw' }))
    await underTab('Ravenclaw')
    unmount()

    const pills = render(() => <Houses variant='pills-raised' />)
    const block = pills.getByRole('tablist').firstElementChild as HTMLElement

    await expect
      .poll(() => block.getBoundingClientRect().height)
      .toBe(pills.getByRole('tab', { name: 'Gryffindor' }).getBoundingClientRect().height)
    expect(getComputedStyle(block).backgroundColor).toBe(
      resolved(colors.background.elevationRaised)
    )
  })

  test('itemWidth equal gives every trigger the same width', () => {
    const { getAllByRole } = render(() => <Houses itemWidth='equal' />)
    const widths = getAllByRole('tab').map((tab) => Math.round(tab.getBoundingClientRect().width))

    expect(new Set(widths).size).toBe(1)
  })

  test('size sets the trigger padding and a disabled trigger cannot be selected', async () => {
    const { getByRole, getAllByRole } = render(() => (
      <Tabs defaultValue='a' size='large'>
        <Tabs.List>
          <Tabs.Trigger value='a'>Open</Tabs.Trigger>
          <Tabs.Trigger value='b' disabled>
            Sealed
          </Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value='a'>A</Tabs.Content>
        <Tabs.Content value='b'>B</Tabs.Content>
      </Tabs>
    ))

    expect(getComputedStyle(getAllByRole('tab')[0]!).paddingTop).toBe('12px')
    expect(getByRole('tab', { name: 'Sealed' })).toBeDisabled()
  })

  test('a row wider than its container scrolls inside the list and the indicator follows the selected tab', async () => {
    const names = ['Charms', 'Potions', 'Herbology', 'Astronomy', 'Divination', 'Arithmancy']
    const { getByRole } = render(() => (
      <div style={{ width: '200px' }}>
        <Tabs defaultValue='Charms'>
          <Tabs.List aria-label='Subjects'>
            <For each={names}>{(name) => <Tabs.Trigger value={name}>{name}</Tabs.Trigger>}</For>
          </Tabs.List>
        </Tabs>
      </div>
    ))
    const list = getByRole('tablist')

    expect(getComputedStyle(list).overflowX).toBe('auto')
    expect(list.clientWidth).toBe(200)
    expect(list.scrollWidth).toBeGreaterThan(200)

    await userEvent.tab()
    await userEvent.keyboard('{End}')
    flush()
    await vi.waitFor(() => expect(list.scrollLeft).toBeGreaterThan(0))

    const selected = getByRole('tab', { name: 'Arithmancy' })
    const indicator = list.querySelector<HTMLElement>('[style*="translateX"]')!
    expect(selected).toHaveAttribute('aria-selected', 'true')
    await vi.waitFor(() =>
      expect(indicator.getBoundingClientRect().left).toBeCloseTo(
        selected.getBoundingClientRect().left,
        0
      )
    )
  })

  test('a controlled value shows without a diagnostic', async () => {
    const { artifact } = await captureArtifact(
      async () => {
        const [value, setValue] = createSignal('gryffindor')
        const { getByRole, queryAllByRole } = render(() => (
          <Houses value={value()} onChange={setValue} />
        ))

        setValue('ravenclaw')
        flush()
        expect(getByRole('tab', { name: 'Ravenclaw' })).toHaveAttribute('aria-selected', 'true')
        await expect.poll(() => queryAllByRole('tabpanel')).toHaveLength(1)
        expect(getByRole('tabpanel')).toHaveTextContent('Wit and learning.')
      },
      { scenario: 'tabs-controlled' }
    )

    expectNoDiagnostics(artifact, { allow: ['EFFECT_RELAY_TEAR'] })
  })
})
