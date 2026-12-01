import { style } from '@vanilla-extract/css'
import { colors } from './colors.css.ts'
import { duration, easing, media, unit } from './tokens.css.ts'
import { focusRing } from './utils.css.ts'

/**
 * Styles for the demo header and pages. Delete this file together with the
 * demo routes when you start your own app; nothing else depends on it.
 */

/** Centred page column. */
export const container = style({
  width: '100%',
  maxWidth: '40rem',
  marginInline: 'auto',
  paddingInline: unit.x4,
  '@media': { [media.medium]: { paddingInline: unit.x6 } }
})

export const header = style({
  borderBottom: `1px solid ${colors.border.neutralFaded}`
})

/** Site name in the header. */
export const brand = style({
  color: colors.foreground.neutral,
  textDecoration: 'none',
  selectors: { '&:focus-visible': focusRing }
})

/** Quiet navigation and list link. */
export const link = style({
  color: colors.foreground.neutralFaded,
  textDecoration: 'none',
  transitionProperty: 'color',
  transitionDuration: duration.fast,
  transitionTimingFunction: easing.standard,
  selectors: {
    '&:hover': { color: colors.foreground.neutral },
    '&:focus-visible': focusRing
  }
})

export const logo = style({
  width: unit.x10,
  height: unit.x10
})
