import { style } from '@vanilla-extract/css'
import { colors, shadow } from '#/styles/colors.css.ts'
import { fontFamily, radius, stroke, unit, zIndex } from '#/styles/tokens.css.ts'

/**
 * `direction: ltr` pins the bar's own order, so switching the document to RTL
 * never mirrors the indicator. Only the button takes pointer events; the pills
 * leave every pointer interaction to the story underneath.
 */
export const bar = style({
  direction: 'ltr',
  position: 'fixed',
  right: unit.x3,
  bottom: unit.x3,
  zIndex: zIndex.fixed,
  display: 'flex',
  alignItems: 'center',
  gap: unit.x1_5,
  pointerEvents: 'none',
  userSelect: 'none',
  fontFamily: fontFamily.monospace,
  fontSize: '0.6875rem',
  lineHeight: 1
})

const capsule = {
  display: 'flex',
  alignItems: 'center',
  gap: unit.x0_5,
  padding: unit.x0_5,
  borderRadius: radius.circular,
  backgroundColor: colors.background.elevationOverlay,
  boxShadow: `${shadow.overlay}, inset 0 0 0 ${stroke.thin} ${colors.border.neutralFaded}`,
  color: colors.foreground.neutralFaded
} as const

export const sizes = style(capsule)

export const size = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: unit.x6,
  padding: `${unit.x1} ${unit.x1_5}`,
  borderRadius: radius.circular,
  selectors: {
    '&[data-active]': {
      backgroundColor: colors.background.primary,
      color: colors.onBackground.primary,
      fontWeight: 700
    }
  }
})

export const direction = style([
  capsule,
  {
    padding: `${unit.x1_5} ${unit.x3}`,
    border: 0,
    cursor: 'pointer',
    pointerEvents: 'auto',
    color: colors.foreground.neutral,
    fontFamily: 'inherit',
    fontSize: 'inherit',
    lineHeight: 'inherit'
  }
])
