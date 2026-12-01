import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '#/styles/colors.css.ts'
import { stroke, unit } from '#/styles/tokens.css.ts'

/**
 * Text field styles. The box itself is the shared `control` recipe, so a field
 * and a Button of one size are one height; these classes place what sits in it:
 * the input, the glyphs, the slots, and the affixes.
 */

/** The box is also the click target for its padding and glyphs. */
export const box = style({ cursor: 'text' })

export const input = style({
  flex: '1 1 0',
  minWidth: 0,
  alignSelf: 'stretch',
  padding: 0,
  border: 'none',
  outline: 'none',
  background: 'none',
  color: 'inherit',
  font: 'inherit',
  selectors: {
    '&::placeholder': { color: colors.foreground.neutralFaded, opacity: 1 },
    '&:disabled': { cursor: 'not-allowed' },
    '&:-webkit-autofill': {
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: colors.foreground.neutral
    }
  }
})

/** A glyph, a slot, or an affix at either end of the input. */
export const adornment = style({ display: 'flex', alignItems: 'center', flexShrink: 0 })

/** Text before or after the value, set off from it by a hairline. */
export const affix = style([
  adornment,
  {
    position: 'relative',
    color: colors.foreground.neutralFaded,
    selectors: {
      '&::after': {
        content: '""',
        position: 'absolute',
        insetBlock: unit.x1_5
      },
      '&[data-position="start"]': { paddingInlineEnd: unit.x2 },
      '&[data-position="start"]::after': {
        insetInlineEnd: 0,
        borderInlineEnd: `${stroke.thin} solid ${colors.border.neutralFaded}`
      },
      '&[data-position="end"]': { paddingInlineStart: unit.x2 },
      '&[data-position="end"]::after': {
        insetInlineStart: 0,
        borderInlineStart: `${stroke.thin} solid ${colors.border.neutralFaded}`
      }
    }
  }
])

/** The text area is the control box itself, so it carries the block padding the box leaves to its input. */
export const textarea = recipe({
  base: {
    display: 'block',
    width: '100%',
    font: 'inherit',
    outline: 'none',
    selectors: {
      '&::placeholder': { color: colors.foreground.neutralFaded, opacity: 1 }
    }
  },
  variants: {
    size: {
      small: { paddingBlock: unit.x1_5 },
      medium: { paddingBlock: unit.x2 },
      large: { paddingBlock: unit.x3 },
      xlarge: { paddingBlock: unit.x4 }
    },
    autoResize: { true: { resize: 'none' } }
  }
})
