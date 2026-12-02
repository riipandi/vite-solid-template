import { componentStateStyles } from '@kobalte/vanilla-extract'
import { createVar, keyframes, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors, shadow } from '#/styles/colors.css.ts'
import { duration, easing, paragraph, radius, stroke, unit } from '#/styles/tokens.css.ts'
import { focusRing } from '#/styles/utils.css.ts'

/**
 * Checkbox styles, shared with the radio and the switch: the root is a two-column
 * grid (the control, then the label, description, and error message), and the
 * control is a box as tall as the label's line. State comes from Kobalte's data
 * attributes on the control; the focus ring follows the hidden input, which sits
 * before the control in the DOM.
 */

const { background, border, foreground, onBackground } = colors

export const choiceLineHeight = createVar()
export const choiceGap = createVar()
const controlBorder = createVar()

export const choiceLayout = style({
  position: 'relative',
  display: 'inline-grid',
  gridTemplateColumns: 'auto minmax(0, 1fr)',
  columnGap: choiceGap,
  alignItems: 'start',
  verticalAlign: 'top',
  color: foreground.neutral,
  cursor: 'pointer',
  userSelect: 'none',
  WebkitTapHighlightColor: 'transparent',
  selectors: { '&[data-disabled]': { cursor: 'not-allowed', color: foreground.disabled } }
})

/** Size sets the label type, the control's height (one text line), and the gap. */
export const choiceRoot = recipe({
  base: choiceLayout,
  variants: {
    size: {
      small: [paragraph.xsmall, { vars: { [choiceLineHeight]: '1rem', [choiceGap]: unit.x1_5 } }],
      medium: [paragraph.small, { vars: { [choiceLineHeight]: '1.25rem', [choiceGap]: unit.x2 } }],
      large: [paragraph.medium, { vars: { [choiceLineHeight]: '1.5rem', [choiceGap]: unit.x2 } }]
    }
  },
  defaultVariants: { size: 'medium' }
})

/** Text beside the control: the label, then the description and the error message. */
export const choiceText = style({ gridColumn: 2, minWidth: 0 })

const invalidControl = {
  vars: { [controlBorder]: border.critical },
  boxShadow: `inset 0 0 0 ${stroke.focus} ${border.critical}`
}

const filledControl = {
  boxShadow: shadow.outline,
  backgroundColor: background.primary,
  vars: { [controlBorder]: background.primary }
}

const disabledControl = {
  cursor: 'not-allowed',
  boxShadow: 'none',
  color: foreground.disabled,
  backgroundColor: background.disabledFaded,
  vars: { [controlBorder]: border.disabled }
}

const disabledFilledControl = {
  backgroundColor: background.disabled,
  vars: { [controlBorder]: 'transparent' }
}

const unchecked = '&:not([data-checked], [data-indeterminate])'

/**
 * The box that shows the choice: Kobalte's Control. A radio rounds it, and a mark
 * sits in it. State classes come in order: invalid, then filled (it clears the
 * invalid ring), then disabled.
 */
export const choiceControl = style([
  {
    gridColumn: 1,
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    boxSizing: 'border-box',
    width: choiceLineHeight,
    height: choiceLineHeight,
    border: `${stroke.thin} solid ${controlBorder}`,
    borderRadius: radius.small,
    backgroundColor: background.elevationBase,
    boxShadow: shadow.outline,
    color: onBackground.primary,
    vars: { [controlBorder]: border.neutral },
    transitionProperty: 'background-color, border-color, box-shadow',
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.standard,
    selectors: { 'input:focus-visible + &': focusRing },
    '@media': {
      '(hover: hover) and (pointer: fine)': {
        selectors: {
          [`${choiceLayout}:hover:not([data-disabled]) &${unchecked}`]: {
            backgroundColor: background.neutralFaded
          }
        }
      }
    }
  },
  componentStateStyles({ invalid: invalidControl }),
  componentStateStyles({ checked: filledControl }),
  componentStateStyles({ indeterminate: filledControl }),
  componentStateStyles({ disabled: disabledControl }),
  {
    selectors: {
      '&[data-disabled][data-checked]': disabledFilledControl,
      '&[data-disabled][data-indeterminate]': disabledFilledControl
    }
  }
])

const enter = keyframes({
  from: { opacity: 0, transform: 'scale(0.4)' },
  to: { opacity: 1, transform: 'scale(1)' }
})

/** The mark appears with a short scale-in, and not at all under reduced motion. */
export const choiceMark = style({
  display: 'flex',
  animation: `${enter} ${duration.fast} ${easing.decelerate} both`,
  '@media': { '(prefers-reduced-motion: reduce)': { animation: 'none' } }
})
