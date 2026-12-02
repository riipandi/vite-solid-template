import { componentStateStyles } from '@kobalte/vanilla-extract'
import { createVar, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors, shadow } from '#/styles/colors.css.ts'
import { duration, easing, label, radius, unit } from '#/styles/tokens.css.ts'
import { focusRing } from '#/styles/utils.css.ts'
import { choiceGap, choiceLayout } from '../checkbox/checkbox.css.ts'

/**
 * Switch styles. The root is the checkbox's two-column grid with the label type
 * (medium weight, as Reshaped sets it); the control is a pill whose thumb slides
 * by the difference between the pill's width and height. State comes from Kobalte's
 * data attributes on the control, and the focus ring follows the hidden input.
 */

const { background } = colors

const height = createVar()
const width = createVar()

export const switchRoot = recipe({
  base: choiceLayout,
  variants: {
    size: {
      small: [
        label.xsmall,
        { vars: { [height]: unit.x4, [width]: unit.x6, [choiceGap]: unit.x1_5 } }
      ],
      medium: [
        label.small,
        { vars: { [height]: unit.x5, [width]: unit.x8, [choiceGap]: unit.x2 } }
      ],
      large: [
        label.medium,
        { vars: { [height]: unit.x6, [width]: unit.x10, [choiceGap]: unit.x2 } }
      ]
    },
    /** The control comes after the text. */
    reversed: {
      true: { gridTemplateColumns: 'minmax(0, 1fr) auto' },
      false: {}
    }
  },
  defaultVariants: { size: 'medium', reversed: false }
})

/** The text beside the pill; the pill's column follows `reversed`. */
export const switchText = recipe({
  base: { minWidth: 0 },
  variants: { reversed: { true: { gridColumn: 1 }, false: { gridColumn: 2 } } },
  defaultVariants: { reversed: false }
})

const checkedPill = {
  backgroundColor: background.primary,
  borderColor: 'transparent'
}

const disabledPill = { cursor: 'not-allowed', backgroundColor: background.disabled }

export const switchControl = recipe({
  base: [
    {
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      boxSizing: 'border-box',
      width,
      height,
      border: `${unit.x0_5} solid transparent`,
      borderRadius: radius.circular,
      backgroundColor: background.neutral,
      cursor: 'pointer',
      transitionProperty: 'background-color, border-color',
      transitionDuration: duration.fast,
      transitionTimingFunction: easing.standard,
      selectors: { 'input:focus-visible + &': focusRing }
    },
    componentStateStyles({ checked: checkedPill }),
    componentStateStyles({ disabled: disabledPill }),
    {
      selectors: {
        /** A checked switch that is off-limits stays recognisably on, at 40% strength. */
        '&[data-disabled][data-checked]': {
          backgroundColor: `color-mix(in srgb, ${background.primary} 40%, transparent)`
        }
      }
    }
  ],
  variants: { reversed: { true: { gridColumn: 2 }, false: { gridColumn: 1 } } },
  defaultVariants: { reversed: false }
})

export const switchThumb = style({
  flexShrink: 0,
  width: `calc(${height} - ${unit.x1})`,
  height: `calc(${height} - ${unit.x1})`,
  borderRadius: radius.circular,
  backgroundColor: colors.white,
  boxShadow: shadow.raised,
  transitionProperty: 'transform',
  transitionDuration: duration.fast,
  transitionTimingFunction: easing.decelerate,
  selectors: {
    '[data-checked] > &': { transform: `translateX(calc(${width} - ${height}))` },
    '[dir="rtl"] [data-checked] > &': { transform: `translateX(calc(${height} - ${width}))` }
  },
  '@media': { '(prefers-reduced-motion: reduce)': { transitionDuration: '0s' } }
})
