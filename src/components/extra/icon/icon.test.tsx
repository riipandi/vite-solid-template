import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, test } from 'vitest'
import IconCheck from '~icons/keyline-icons/check'
import IconChevronDown from '~icons/keyline-icons/chevron-down'
import { colors } from '#/styles/colors.css.ts'
import { Icon } from './icon'

/** The `<span>` around the glyph; the icon is decorative, so it has no role to query. */
const wrapper = (container: HTMLElement) => container.querySelector('span')!

describe('Icon Component', () => {
  test('draws a Keyline glyph as an svg that fills the box', () => {
    const { container } = render(() => <Icon svg={IconCheck} />)
    const svg = container.querySelector('svg')!

    expect(svg.querySelector('path')).toHaveAttribute('d')
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg.getBoundingClientRect().height).toBe(
      wrapper(container).getBoundingClientRect().height
    )
  })

  test('is decorative without a label and an image with one', () => {
    const { container, getByRole, queryByRole } = render(() => (
      <>
        <Icon svg={IconChevronDown} />
        <Icon svg={IconCheck} label='Fellowship of the Priory of Sion verified' />
      </>
    ))

    expect(container.querySelector('span')).toHaveAttribute('aria-hidden', 'true')
    expect(
      getByRole('img', { name: 'Fellowship of the Priory of Sion verified' })
    ).not.toHaveAttribute('aria-hidden')
    expect(queryByRole('img', { name: '' })).toBeNull()
  })

  test('sizes the box from a control size, a number of units, or a CSS length', () => {
    const { container } = render(() => (
      <>
        <Icon svg={IconCheck} size='large' />
        <Icon svg={IconCheck} size={6} />
        <Icon svg={IconCheck} size='2rem' />
        <Icon svg={IconCheck} />
      </>
    ))
    const [large, units, length, inherited] = Array.from(container.querySelectorAll('span'))

    expect(getComputedStyle(large!).height).toBe('20px')
    expect(getComputedStyle(units!).height).toBe('24px')
    expect(getComputedStyle(length!).height).toBe('32px')
    expect(getComputedStyle(large!).width).toBe('20px')
    expect(getComputedStyle(inherited!).height).toBe(getComputedStyle(inherited!).fontSize)
  })

  test('takes a foreground token colour and does not forward its props as attributes', () => {
    const { container } = render(() => (
      <Icon svg={IconCheck} color='critical' size='small' autoWidth data-testid='icon' />
    ))
    const reference = document.createElement('div')
    reference.style.color = colors.foreground.critical
    document.body.append(reference)
    const icon = wrapper(container)

    expect(getComputedStyle(icon).color).toBe(getComputedStyle(reference).color)
    for (const attribute of ['svg', 'size', 'color', 'autoWidth', 'label']) {
      expect(icon).not.toHaveAttribute(attribute)
    }
    expect(icon).toHaveAttribute('data-testid', 'icon')
    reference.remove()
  })

  test('follows a changed size and label without a diagnostic', async () => {
    const { artifact } = await captureArtifact(
      () => {
        const [size, setSize] = createSignal<'small' | 'xlarge'>('small')
        const [label, setLabel] = createSignal<string | undefined>()
        const { container } = render(() => <Icon svg={IconCheck} size={size()} label={label()} />)
        const icon = wrapper(container)

        expect(getComputedStyle(icon).height).toBe('14px')
        expect(icon).toHaveAttribute('aria-hidden', 'true')

        setSize('xlarge')
        setLabel('Rose Line')
        flush()

        expect(getComputedStyle(icon).height).toBe('24px')
        expect(icon).toHaveAttribute('role', 'img')
        expect(icon).toHaveAccessibleName('Rose Line')
        expect(icon).not.toHaveAttribute('aria-hidden')
      },
      { scenario: 'icon-size-and-label' }
    )

    expectNoDiagnostics(artifact)
  })
})
