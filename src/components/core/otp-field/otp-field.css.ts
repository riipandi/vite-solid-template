import { keyframes, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '#/styles/colors.css.ts'
import { radius, stroke, unit } from '#/styles/tokens.css.ts'

/**
 * OTP field styles. The cells are the shared `control` box made square: as wide
 * as a control of that size is tall. Kobalte lays one transparent input over the
 * row of cells, so the cells only draw the value, the active cell, and the caret.
 */

export const root = style({ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' })

/** Kobalte makes its root ignore the pointer; the label gets it back so a click focuses the input. */
export const label = style({ pointerEvents: 'auto' })

export const cells = style({ position: 'relative', display: 'inline-flex', gap: unit.x2 })

export const cell = recipe({
  base: {
    position: 'relative',
    justifyContent: 'center',
    paddingInline: 0,
    cursor: 'text',
    selectors: {
      '&[data-active]': { boxShadow: `inset 0 0 0 ${stroke.focus} ${colors.border.primary}` }
    }
  },
  variants: {
    size: {
      small: { width: `calc(${unit.x1} * 7)`, borderRadius: radius.small },
      medium: { width: `calc(${unit.x1} * 9)` },
      large: { width: `calc(${unit.x1} * 12)` },
      xlarge: { width: `calc(${unit.x1} * 14)` }
    }
  }
})

const blink = keyframes({
  '0%, 49.9%, 100%': { opacity: 1 },
  '50%, 99.9%': { opacity: 0 }
})

export const caret = style({
  position: 'absolute',
  top: '50%',
  left: '50%',
  width: stroke.thin,
  height: '1.25em',
  transform: 'translate(-50%, -50%)',
  borderRadius: radius.circular,
  backgroundColor: colors.foreground.neutralFaded,
  animation: `${blink} 1s ease-out infinite`,
  '@media': { '(prefers-reduced-motion: reduce)': { animation: 'none' } }
})
