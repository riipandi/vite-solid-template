import { Slider as KSlider, useSliderContext } from '@kobalte/core/slider'
import {
  createContext,
  createSignal,
  createMemo,
  omit,
  onSettled,
  Repeat,
  Show,
  useContext
} from 'solid-js'
import type { Accessor, ComponentProps } from 'solid-js'
import { field } from '#/styles/utils.css.ts'
import { fill, fullRow, labelCell, root, thumb, tooltip, track, valueLabel } from './slider.css.ts'

export type SliderSize = 'small' | 'medium' | 'large'

type SliderContextValue = { size: Accessor<SliderSize>; values: Accessor<number[]> }

const SliderContext = createContext<SliderContextValue>({
  size: () => 'medium',
  values: () => []
})

/** Label, description, and error message take the medium or the large type, as the field does. */
const fieldSize = (size: SliderSize) => (size === 'large' ? 'large' : 'medium')

/**
 * Picks a value, or a range, by dragging a thumb or with the keyboard, on
 * Kobalte's Slider (`https://kobalte.dev/docs/core/components/slider`) with the look
 * of Reshaped's Slider (`https://www.reshaped.so/docs/components/slider`). Kobalte
 * takes its value as a list, one number per thumb, so a range is a list of two:
 * `value` and `defaultValue` with `onChange(values)` and `onChangeEnd(values)`,
 * `minValue`, `maxValue`, `step`, `minStepsBetweenThumbs`, `validationState`,
 * `disabled`. Anatomy: `Slider.Label`, `Slider.ValueLabel` (beside the label),
 * `Slider.Control` (the track, the fill, and one thumb per value), `.Description`,
 * `.ErrorMessage`. The arrow keys step, PageUp and PageDown take a larger step,
 * Home and End jump to the ends. The slider is horizontal.
 */
export type SliderProps = Omit<ComponentProps<typeof KSlider>, 'orientation'> & {
  /** Thumb and track size. @default 'medium' */
  size?: SliderSize
}

function SliderRoot(props: SliderProps) {
  const rest = omit(props, 'size', 'class', 'onChange', 'onChangeEnd')
  const size = () => props.size ?? 'medium'
  /** Kobalte keeps its values private; the thumbs need them for their value labels. */
  const [internal, setInternal] = createSignal<number[]>(
    () => props.defaultValue ?? [props.minValue ?? 0]
  )
  const values = () => props.value ?? internal()

  return (
    <SliderContext value={{ size, values }}>
      <KSlider
        {...rest}
        onChange={(next) => {
          setInternal(next)
          props.onChange?.(next)
        }}
        onChangeEnd={(next) => props.onChangeEnd?.(next)}
        class={[root({ size: size() }), field.root[fieldSize(size())], props.class]}
      />
    </SliderContext>
  )
}

function SliderLabel(props: ComponentProps<typeof KSlider.Label>) {
  const context = useContext(SliderContext)
  const rest = omit(props, 'class')

  return (
    <KSlider.Label
      {...rest}
      class={[field.label[fieldSize(context.size())], labelCell, props.class]}
    />
  )
}

/** The current value, as text, at the end of the label's row. */
function SliderValueLabel(props: ComponentProps<typeof KSlider.ValueLabel>) {
  const context = useContext(SliderContext)
  const rest = omit(props, 'class')

  return (
    <KSlider.ValueLabel
      {...rest}
      class={[field.label[fieldSize(context.size())], valueLabel, props.class]}
    />
  )
}

/**
 * Kobalte decides a thumb may change its value in an effect that reads the
 * thumb's index before the collection has registered the thumb, so the index is
 * -1 and no thumb ever takes the keyboard or the pointer. Marking it here, once
 * the thumb has settled, is what makes the slider move.
 */
function EditableThumb(props: { index: number }) {
  const slider = useSliderContext()
  onSettled(() => slider.state.setThumbEditable(props.index, true))

  return null
}

/**
 * The track, the fill, and one thumb for each value. Each thumb carries a value
 * label while it is hovered, pressed, or focused; `renderValue` formats it, and
 * `false` hides it.
 */
export type SliderControlProps = ComponentProps<typeof KSlider.Track> & {
  renderValue?: false | ((value: number) => string)
}

function SliderControl(props: SliderControlProps) {
  const context = useContext(SliderContext)
  const rest = omit(props, 'class', 'children', 'renderValue')
  /** A memo, so a changed value moves a thumb and only a changed number of values replaces them. */
  const thumbCount = createMemo(() => context.values().length)
  const format = (value: number | undefined) => {
    if (value === undefined) return ''
    return typeof props.renderValue === 'function' ? props.renderValue(value) : String(value)
  }

  return (
    <KSlider.Track {...rest} class={[track, props.class]}>
      <KSlider.Fill class={fill} />
      <Repeat count={thumbCount()}>
        {(index) => (
          <KSlider.Thumb class={thumb}>
            <EditableThumb index={index} />
            <KSlider.Input inert />
            <Show when={props.renderValue !== false}>
              <span aria-hidden='true' class={tooltip}>
                {format(context.values()[index])}
              </span>
            </Show>
          </KSlider.Thumb>
        )}
      </Repeat>
    </KSlider.Track>
  )
}

function SliderDescription(props: ComponentProps<typeof KSlider.Description>) {
  const context = useContext(SliderContext)
  const rest = omit(props, 'class')

  return (
    <KSlider.Description
      {...rest}
      class={[field.description[fieldSize(context.size())], fullRow, props.class]}
    />
  )
}

function SliderErrorMessage(props: ComponentProps<typeof KSlider.ErrorMessage>) {
  const context = useContext(SliderContext)
  const rest = omit(props, 'class')

  return (
    <KSlider.ErrorMessage
      {...rest}
      class={[field.errorMessage[fieldSize(context.size())], fullRow, props.class]}
    />
  )
}

export const Slider = Object.assign(SliderRoot, {
  Label: SliderLabel,
  ValueLabel: SliderValueLabel,
  Control: SliderControl,
  Description: SliderDescription,
  ErrorMessage: SliderErrorMessage
})
