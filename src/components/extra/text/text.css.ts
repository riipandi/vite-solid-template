import { style, styleVariants } from '@vanilla-extract/css'
import { createSprinkles, defineProperties } from '@vanilla-extract/sprinkles'
import { colors } from '#/styles/colors.css.ts'
import { duration, easing, fontFamily, fontWeight, media, typography } from '#/styles/tokens.css.ts'
import type { TextStyle, TextVariant } from '#/styles/types.ts'

/** Text styles keyed by their token path: `title.h1`, `paragraph.medium`, … */
const variants = Object.fromEntries(
  Object.entries(typography).flatMap(([group, styles]) =>
    Object.entries(styles).map(([size, rule]) => [`${group}.${size}`, rule])
  )
) as Record<TextVariant, TextStyle>

/** `weight` overrides the weight of the variant at every viewport. */
const weights = {
  regular: `${fontWeight.regular} !important`,
  medium: `${fontWeight.medium} !important`,
  semibold: `${fontWeight.semibold} !important`,
  bold: `${fontWeight.bold} !important`,
  extrabold: `${fontWeight.extrabold} !important`
}

/** Responsive props: variant, weight and align can change per viewport. */
export const textAtoms = createSprinkles(
  defineProperties({
    conditions: {
      small: {},
      medium: { '@media': media.medium },
      large: { '@media': media.large },
      xlarge: { '@media': media.xlarge }
    },
    defaultCondition: 'small',
    responsiveArray: ['small', 'medium', 'large', 'xlarge'],
    properties: {
      font: variants,
      fontWeight: weights,
      textAlign: ['start', 'center', 'end']
    }
  })
)

/** Resets heading and paragraph defaults so only the props style the text. */
export const root = style({
  margin: 0,
  padding: 0,
  transition: `color ${duration.fast} ${easing.standard}`
})

export const color = styleVariants(colors.foreground, (value) => ({ color: value }))

export const monospace = style({ fontFamily: fontFamily.monospace })
export const numeric = style({ fontVariantNumeric: 'tabular-nums' })
export const lineThrough = style({ textDecoration: 'line-through' })
export const balance = style({ textWrap: 'balance' })

/** Clamps to `-webkit-line-clamp` lines, set inline from `maxLines`. */
export const clamp = style({
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden'
})

/** A single clamped line also breaks long words, so they truncate too. */
export const breakAll = style({ wordBreak: 'break-all' })
