import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { colors } from '#/styles/colors.css.ts'
import { Slider } from './slider'
import type { SliderProps } from './slider'

function Wand(props: SliderProps & { renderValue?: false | ((value: number) => string) }) {
  return (
    <Slider {...props}>
      <Slider.Label>Wand length</Slider.Label>
      <Slider.ValueLabel />
      <Slider.Control renderValue={props.renderValue} />
      <Slider.Description>In inches.</Slider.Description>
    </Slider>
  )
}

/** The thumbs are the elements with `role=slider` that Kobalte makes focusable. */
const thumbs = (container: Element) =>
  Array.from(container.querySelectorAll<HTMLElement>('span[role=slider]'))

function resolved(token: string) {
  const probe = document.createElement('div')
  probe.style.backgroundColor = token
  document.body.append(probe)
  const value = getComputedStyle(probe).backgroundColor
  probe.remove()
  return value
}

describe('Slider Component', () => {
  test('is a labelled slider with its value, range, and description', () => {
    const { container, getByText } = render(() => (
      <Wand defaultValue={[11]} minValue={9} maxValue={15} size='large' />
    ))
    const [thumb] = thumbs(container)

    expect(thumb).toHaveAttribute('aria-valuenow', '11')
    expect(thumb).toHaveAttribute('aria-valuemin', '9')
    expect(thumb).toHaveAttribute('aria-valuemax', '15')
    expect(thumb).toHaveAccessibleName('Wand length')
    expect(getByText('In inches.')).toBeInTheDocument()
    expect(thumb).not.toHaveAttribute('size')
  })

  test('two values draw two thumbs and a fill between them', () => {
    const { container } = render(() => <Wand defaultValue={[20, 60]} />)
    const [low, high] = thumbs(container)
    const fill = container.querySelector('[data-orientation] > div > div') as HTMLElement

    expect(thumbs(container)).toHaveLength(2)
    expect(high!.getBoundingClientRect().left).toBeGreaterThan(low!.getBoundingClientRect().left)
    expect(fill.getBoundingClientRect().width).toBeGreaterThan(0)
    expect(getComputedStyle(fill).backgroundColor).toBe(resolved(colors.background.primary))
  })

  test('the arrow keys step, Page keys take a larger step, Home and End jump to the ends', async () => {
    const onChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { container } = render(() => (
          <Wand defaultValue={[50]} step={5} onChange={onChange} />
        ))
        const [thumb] = thumbs(container)

        await userEvent.tab()
        expect(thumb).toHaveFocus()
        await userEvent.keyboard('{ArrowRight}')
        expect(onChange).toHaveBeenLastCalledWith([55])
        await userEvent.keyboard('{ArrowUp}')
        expect(onChange).toHaveBeenLastCalledWith([60])
        await userEvent.keyboard('{ArrowLeft}{ArrowDown}')
        expect(onChange).toHaveBeenLastCalledWith([50])
        await userEvent.keyboard('{PageUp}')
        expect(Number(thumb!.getAttribute('aria-valuenow'))).toBeGreaterThan(55)
        await userEvent.keyboard('{End}')
        expect(thumb).toHaveAttribute('aria-valuenow', '100')
        await userEvent.keyboard('{Home}')
        expect(thumb).toHaveAttribute('aria-valuenow', '0')
      },
      { scenario: 'slider-keyboard' }
    )

    expectNoDiagnostics(artifact)
  })

  test('the value label shows beside the label and on the focused thumb', async () => {
    const { container, getByText } = render(() => (
      <Wand defaultValue={[12]} renderValue={(value) => `${value} in`} />
    ))
    const tooltip = container.querySelector('span[aria-hidden=true]') as HTMLElement

    expect(getByText('12 in')).toBe(tooltip)
    expect(getComputedStyle(tooltip).opacity).toBe('0')

    await userEvent.tab()
    await expect.poll(() => getComputedStyle(tooltip).opacity).toBe('1')

    await userEvent.keyboard('{ArrowRight}')
    expect(tooltip).toHaveTextContent('13 in')
  })

  test('renderValue false draws no value label on the thumb', () => {
    const { container } = render(() => <Wand defaultValue={[12]} renderValue={false} />)

    expect(container.querySelector('span[aria-hidden=true]')).toBeNull()
  })

  test('a controlled value moves the thumb without a diagnostic', async () => {
    const { artifact } = await captureArtifact(
      async () => {
        const [value, setValue] = createSignal([10])
        const { container } = render(() => <Wand value={value()} onChange={setValue} />)

        setValue([42])
        flush()
        expect(thumbs(container)[0]).toHaveAttribute('aria-valuenow', '42')
        expect(container.querySelector('span[aria-hidden=true]')).toHaveTextContent('42')
      },
      { scenario: 'slider-controlled' }
    )

    expectNoDiagnostics(artifact)
  })

  test('an invalid slider marks the thumb, not the hidden range input', () => {
    const { container } = render(() => <Wand validationState='invalid' defaultValue={[5]} />)
    const [thumb] = thumbs(container)
    const input = container.querySelector('input[type=range]')

    expect(thumb).toBeInvalid()
    expect(thumb).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('hidden')
    expect(input).toHaveAttribute('aria-hidden', 'true')
  })

  test('disabled takes the thumb out of the tab order', async () => {
    const { container } = render(() => <Wand disabled defaultValue={[30]} />)

    expect(thumbs(container)[0]).not.toHaveAttribute('tabindex')
    await userEvent.tab()
    expect(thumbs(container)[0]).not.toHaveFocus()
    expect(getComputedStyle(thumbs(container)[0]!).cursor).toBe('not-allowed')
  })
})
