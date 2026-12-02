import { createVar, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '#/styles/colors.css.ts'
import { duration, easing, stroke, unit } from '#/styles/tokens.css.ts'

/**
 * Number field styles. The box is the shared `control` recipe and the input and
 * affixes are the text field's (`text-field.css.ts`); these classes add the
 * stepper column at the end of the box: two stacked halves with a chevron each,
 * or, on a touch screen, a row of minus and plus buttons as wide as two squares.
 */

const touch = '(pointer: coarse) and (hover: none)'
const dividerColor = createVar()
const stepperWidth = createVar()
const touchWidth = createVar()

/** Sizes the box reserves for the steppers, so the value never sits under them. */
export const box = recipe({
  base: {
    position: 'relative',
    overflow: 'hidden',
    fontVariantNumeric: 'tabular-nums'
  },
  variants: {
    size: {
      small: { vars: { [stepperWidth]: unit.x4, [touchWidth]: `calc(${unit.x1} * 14)` } },
      medium: { vars: { [stepperWidth]: unit.x5, [touchWidth]: `calc(${unit.x1} * 18)` } },
      large: { vars: { [stepperWidth]: unit.x6, [touchWidth]: `calc(${unit.x1} * 24)` } },
      xlarge: { vars: { [stepperWidth]: unit.x7, [touchWidth]: `calc(${unit.x1} * 28)` } }
    }
  },
  defaultVariants: { size: 'medium' }
})

export const reserve = style({
  paddingInlineEnd: `calc(${stepperWidth} + ${unit.x2})`,
  '@media': { [touch]: { paddingInlineEnd: `calc(${touchWidth} + ${unit.x2})` } }
})

export const steppers = recipe({
  base: {
    position: 'absolute',
    insetBlock: 0,
    insetInlineEnd: 0,
    display: 'flex',
    flexDirection: 'column',
    width: stepperWidth,
    vars: { [dividerColor]: colors.border.neutralFaded },
    '@media': { [touch]: { flexDirection: 'row-reverse', width: touchWidth } }
  },
  variants: {
    variant: {
      outline: {
        borderInlineStart: `${stroke.thin} solid ${colors.border.neutral}`,
        vars: { [dividerColor]: colors.border.neutral }
      },
      faded: {},
      headless: {}
    }
  },
  defaultVariants: { variant: 'outline' }
})

/** One half of the column; its hover fill follows the field's own faded highlight. */
export const stepper = style({
  display: 'flex',
  flex: '1 1 0',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: 0,
  margin: 0,
  padding: 0,
  border: 'none',
  background: 'none',
  color: 'inherit',
  cursor: 'pointer',
  touchAction: 'manipulation',
  userSelect: 'none',
  WebkitTapHighlightColor: 'transparent',
  transition: `background-color ${duration.fast} ${easing.standard}, color ${duration.fast} ${easing.standard}`,
  selectors: {
    '& + &': { borderBlockStart: `${stroke.thin} solid ${dividerColor}` },
    '&:disabled': { color: colors.foreground.disabled, cursor: 'not-allowed' }
  },
  '@media': {
    '(hover: hover) and (pointer: fine)': {
      selectors: {
        '&:hover:not(:disabled)': { background: colors.background.neutralHighlightedFaded }
      }
    },
    [touch]: {
      selectors: {
        '& + &': {
          borderBlockStart: 'none',
          borderInlineEnd: `${stroke.thin} solid ${dividerColor}`
        }
      }
    }
  }
})

/** A touch screen swaps the chevron for a plus or a minus. */
export const mouseGlyph = style({
  '@media': { [touch]: { display: 'none' } }
})

export const touchGlyph = style({
  display: 'none',
  '@media': { [touch]: { display: 'inline-flex' } }
})
