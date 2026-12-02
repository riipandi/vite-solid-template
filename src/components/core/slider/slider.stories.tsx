import { createSignal, For } from 'solid-js'
import { expect, fn } from 'storybook/test'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Slider } from './slider'
import type { SliderProps, SliderSize } from './slider'

const sizes: SliderSize[] = ['small', 'medium', 'large']

const meta = preview.meta({
  title: 'Core Components/Slider',
  component: Slider,
  tags: ['autodocs', 'unstable'],
  /** Kobalte's slider reports STRICT_READ_UNTRACKED, EFFECT_WRITES_OWN_SOURCE, and EFFECT_RELAY_TEAR while it mounts, whatever the props. */
  parameters: { consoleErrors: 'off' },
  argTypes: {
    size: { control: 'inline-radio', options: sizes },
    validationState: { control: 'inline-radio', options: ['valid', 'invalid'] },
    onChange: { control: false },
    onChangeEnd: { control: false }
  }
})

function Wand(props: SliderProps & { renderValue?: false | ((value: number) => string) }) {
  return (
    <Slider {...props}>
      <Slider.Label>Wand length</Slider.Label>
      <Slider.ValueLabel />
      <Slider.Control renderValue={props.renderValue} />
      <Slider.Description>Measured in inches by Ollivander.</Slider.Description>
    </Slider>
  )
}

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { size: 'medium', minValue: 0, maxValue: 100, step: 1 },
  parameters: {
    controls: {
      disable: false,
      include: ['size', 'validationState', 'disabled', 'readOnly', 'minValue', 'maxValue', 'step']
    }
  },
  render: (args) => (
    <View paddingTop={8}>
      <Wand {...args} defaultValue={[40]} />
    </View>
  )
})

export const Sizes = meta.story({
  render: () => (
    <View gap={8} paddingTop={8}>
      <For each={sizes}>{(size) => <Wand size={size} defaultValue={[30]} />}</For>
    </View>
  )
})

/** Two values make a range: two thumbs with the fill between them. */
export const Range = meta.story({
  render: () => (
    <View paddingTop={8}>
      <Wand defaultValue={[20, 70]} minStepsBetweenThumbs={5} />
    </View>
  ),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('span[role=slider]')).toHaveLength(2)
  }
})

export const Steps = meta.story({
  render: () => (
    <View paddingTop={8}>
      <Wand defaultValue={[50]} step={10} />
    </View>
  )
})

/** `renderValue` formats the value label; `false` hides it. */
export const ValueLabels = meta.story({
  render: () => (
    <View gap={8} paddingTop={8}>
      <Wand defaultValue={[11]} minValue={9} maxValue={15} renderValue={(value) => `${value} in`} />
      <Wand defaultValue={[11]} minValue={9} maxValue={15} renderValue={false} />
    </View>
  )
})

export const Invalid = meta.story({
  render: () => (
    <View paddingTop={8}>
      <Slider validationState='invalid' defaultValue={[5]}>
        <Slider.Label>Wand length</Slider.Label>
        <Slider.Control />
        <Slider.ErrorMessage>A wand cannot be shorter than 9 inches.</Slider.ErrorMessage>
      </Slider>
    </View>
  ),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('input[type=range]')).toBeInvalid()
  }
})

export const Disabled = meta.story({
  render: () => (
    <View paddingTop={8}>
      <Wand disabled defaultValue={[60]} />
    </View>
  ),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('span[role=slider]')).not.toHaveAttribute('tabindex')
  }
})

/** Tab reaches a thumb; the arrow keys step, PageUp takes a larger step, Home and End jump to the ends. */
export const KeyboardSteps = meta.story({
  args: { onChange: fn() },
  render: (args) => (
    <View paddingTop={8}>
      <Wand defaultValue={[50]} step={5} onChange={args.onChange} />
    </View>
  ),
  play: async ({ args, canvasElement, userEvent }) => {
    const thumb = canvasElement.querySelector('span[role=slider]')!

    await userEvent.tab()
    await expect(thumb).toHaveFocus()
    await expect(getComputedStyle(thumb).outlineStyle).toBe('solid')

    await userEvent.keyboard('{ArrowRight}')
    await expect(args.onChange).toHaveBeenLastCalledWith([55])
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}')
    await expect(args.onChange).toHaveBeenLastCalledWith([45])
    await userEvent.keyboard('{PageUp}')
    await expect(Number(thumb.getAttribute('aria-valuenow'))).toBeGreaterThan(50)
    await userEvent.keyboard('{End}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '100')
    await userEvent.keyboard('{Home}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '0')
  }
})

export const Controlled = meta.story({
  render: () => {
    const [value, setValue] = createSignal([25])

    return (
      <View gap={3} paddingTop={8}>
        <Wand value={value()} onChange={setValue} />
        <span>The wand is {value()[0]} inches long.</span>
      </View>
    )
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    canvasElement.querySelector<HTMLElement>('span[role=slider]')!.focus()
    await userEvent.keyboard('{ArrowRight}')

    await expect(canvas.getByText('The wand is 26 inches long.')).toBeVisible()
  }
})
