import { createVar, style } from '@vanilla-extract/css'
import { type RecipeVariants, recipe } from '@vanilla-extract/recipes'
import { colors } from '#/styles/colors.css.ts'
import { duration, easing, label, radius, stroke, unit } from '#/styles/tokens.css.ts'
import type { ColorRole } from '#/styles/types.ts'
import { focusRing } from '#/styles/utils.css.ts'

/**
 * Badge styles: `variant` × `color` set the colour variables, `size` sets
 * spacing and type, and a badge with no content collapses to a dot.
 */

const { background, border, foreground, onBackground } = colors

const backgroundColor = createVar()
const textColor = createVar()
const borderColor = createVar()
const paddingBlock = createVar()
const paddingInline = createVar()
const lineHeight = createVar()
const dotSize = createVar()
const gap = createVar()

const hues: ColorRole[] = ['neutral', 'primary', 'critical', 'warning', 'positive']

export const badge = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
    maxWidth: '100%',
    minWidth: `calc(${lineHeight} + ${paddingBlock} * 2)`,
    minHeight: `calc(${lineHeight} + ${paddingBlock} * 2)`,
    paddingBlock,
    paddingInline,
    verticalAlign: 'top',
    borderRadius: radius.small,
    backgroundColor,
    boxShadow: `inset 0 0 0 ${stroke.thin} ${borderColor}`,
    color: textColor,
    transitionProperty: 'opacity, background-color, box-shadow',
    transitionDuration: duration.medium,
    transitionTimingFunction: easing.standard,
    vars: { [borderColor]: 'transparent' }
  },
  variants: {
    variant: { solid: {}, faded: {} },
    color: Object.fromEntries(hues.map((hue) => [hue, {}])) as Record<ColorRole, object>,
    size: {
      small: [
        label.xsmall,
        {
          vars: {
            [paddingBlock]: unit.x0_5,
            [paddingInline]: unit.x1_5,
            [lineHeight]: '1rem',
            [dotSize]: unit.x2,
            [gap]: unit.x1
          }
        }
      ],
      medium: [
        label.xsmall,
        {
          vars: {
            [paddingBlock]: unit.x1,
            [paddingInline]: unit.x2,
            [lineHeight]: '1rem',
            [dotSize]: unit.x3,
            [gap]: unit.x1
          }
        }
      ],
      large: [
        label.small,
        {
          vars: {
            [paddingBlock]: unit.x1,
            [paddingInline]: `calc(${unit.x0_5} * 5)`,
            [lineHeight]: '1.25rem',
            [dotSize]: unit.x4,
            [gap]: unit.x1_5
          }
        }
      ]
    },
    rounded: { true: { borderRadius: radius.circular } },
    /** Marks a badge that stands for an active state. */
    highlighted: { true: { opacity: 0.8 } },
    /** No text and no icon: a dot. */
    empty: {
      true: { width: dotSize, height: dotSize, minWidth: 'auto', minHeight: 'auto', padding: 0 }
    }
  },
  compoundVariants: hues.flatMap((hue) => [
    {
      variants: { variant: 'solid' as const, color: hue },
      style: { vars: { [backgroundColor]: background[hue], [textColor]: onBackground[hue] } }
    },
    {
      variants: { variant: 'faded' as const, color: hue },
      style: {
        vars: {
          [backgroundColor]: background[`${hue}Faded` as const],
          [borderColor]: border[`${hue}Faded` as const],
          [textColor]: hue === 'neutral' ? foreground.neutralFaded : foreground[hue]
        }
      }
    }
  ]),
  defaultVariants: { variant: 'solid', color: 'neutral', size: 'medium' }
})

export type BadgeVariants = NonNullable<RecipeVariants<typeof badge>>

export const content = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap,
  minWidth: 0,
  maxWidth: '100%'
})

export const text = style({
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap'
})

/** A glyph sits closer to the edge than text does, so it pulls into the padding. */
export const glyph = style({
  flexShrink: 0,
  selectors: {
    '&:first-child': { marginInlineStart: `calc(${unit.x0_5} * -1)` },
    '&:last-child': { marginInlineEnd: `calc(${unit.x0_5} * -1)` },
    '&:only-child': { marginInline: `calc(${unit.x1} * -1)` }
  }
})

export const dismiss = style({
  display: 'inline-flex',
  flexShrink: 0,
  padding: 0,
  border: 'none',
  borderRadius: radius.small,
  background: 'none',
  color: 'inherit',
  cursor: 'pointer',
  transition: `opacity ${duration.fast} ${easing.standard}`,
  selectors: {
    '&:last-child': { marginInlineEnd: `calc(${unit.x0_5} * -1)` },
    '&:focus-visible': focusRing
  },
  '@media': { '(hover: hover) and (pointer: fine)': { selectors: { '&:hover': { opacity: 0.8 } } } }
})
