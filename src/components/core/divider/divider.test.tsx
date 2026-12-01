import { render } from '@solidjs/testing-library'
import { describe, expect, test } from 'vitest'
import { Divider } from './divider'

const pseudo = (element: Element, which: '::before' | '::after') =>
  getComputedStyle(element, which).content

describe('Divider Component', () => {
  test('is a separator, vertical only when asked, without leaking visual props', () => {
    const { getAllByRole } = render(() => (
      <>
        <Divider />
        <Divider vertical blank color='neutral' inset={2} contentPosition='start' />
      </>
    ))
    const [horizontal, vertical] = getAllByRole('separator')

    expect(horizontal).not.toHaveAttribute('aria-orientation')
    expect(vertical).toHaveAttribute('aria-orientation', 'vertical')
    for (const attribute of ['vertical', 'blank', 'color', 'inset', 'contentPosition']) {
      expect(vertical).not.toHaveAttribute(attribute)
    }
  })

  test('draws one line without a label and a line on each side of a centred one', () => {
    const { getByRole, getByText } = render(() => (
      <>
        <div role='group' aria-label='bare'>
          <Divider />
        </div>
        <Divider>Chamber of Secrets</Divider>
      </>
    ))
    const bare = getByRole('group', { name: 'bare' }).firstElementChild!
    const labelled = getByText('Chamber of Secrets').parentElement!

    expect(pseudo(bare, '::before')).toBe('""')
    expect(pseudo(bare, '::after')).toBe('none')
    expect(pseudo(labelled, '::before')).toBe('""')
    expect(pseudo(labelled, '::after')).toBe('""')
  })

  test('moves the label to the start or the end by dropping a line', () => {
    const { getByText } = render(() => (
      <>
        <Divider contentPosition='start'>Start</Divider>
        <Divider contentPosition='end'>End</Divider>
      </>
    ))
    const start = getByText('Start').parentElement!
    const end = getByText('End').parentElement!

    expect(pseudo(start, '::before')).toBe('none')
    expect(pseudo(start, '::after')).toBe('""')
    expect(pseudo(end, '::before')).toBe('""')
    expect(pseudo(end, '::after')).toBe('none')
  })

  test('hides the label of a vertical divider and insets along the axis', () => {
    const { getByText, getAllByRole } = render(() => (
      <>
        <Divider vertical inset={2}>
          Rose Line
        </Divider>
        <Divider inset={3} />
      </>
    ))
    const [vertical, horizontal] = getAllByRole('separator')

    expect(getComputedStyle(getByText('Rose Line')).display).toBe('none')
    expect(getComputedStyle(vertical!).paddingTop).toBe('8px')
    expect(getComputedStyle(horizontal!).paddingLeft).toBe('12px')
  })

  test('a blank divider takes a negative margin so it overlays a border', () => {
    const { getAllByRole } = render(() => (
      <>
        <Divider blank />
        <Divider blank vertical />
      </>
    ))
    const [horizontal, vertical] = getAllByRole('separator')

    expect(getComputedStyle(horizontal!).marginTop).toBe('-1px')
    expect(getComputedStyle(vertical!).marginLeft).toBe('-1px')
  })
})
