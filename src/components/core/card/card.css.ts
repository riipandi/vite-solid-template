import { style } from '@vanilla-extract/css'
import { colors } from '#/styles/colors.css.ts'
import { duration, easing, label, paragraph, stroke, unit, zIndex } from '#/styles/tokens.css.ts'
import { focusRing } from '#/styles/utils.css.ts'

/**
 * Card styles on top of the `surface` recipe, which draws the box. The card
 * adds a hover wash for an actionable card and a primary inset ring for a
 * selected one; both sit on the content layer so they follow the corners.
 */

export const card = style({
  position: 'relative',
  display: 'block',
  padding: 0,
  textAlign: 'initial',
  font: 'inherit',
  selectors: {
    '&:focus-visible': focusRing,
    '&[data-actionable]': { cursor: 'pointer' }
  }
})

export const content = style({
  height: '100%',
  overflow: 'hidden',
  borderRadius: 'inherit',
  selectors: {
    '[data-selected] > &::after': {
      content: '""',
      position: 'absolute',
      inset: 0,
      zIndex: zIndex.relative,
      borderRadius: 'inherit',
      boxShadow: `inset 0 0 0 calc(${stroke.thin} * 2) ${colors.border.primary}`,
      pointerEvents: 'none'
    },
    '[data-actionable]:not([data-selected]) > &::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      backgroundColor: colors.background.neutralFaded,
      opacity: 0,
      pointerEvents: 'none',
      transition: `opacity ${duration.fast} ${easing.standard}`
    }
  },
  '@media': {
    '(hover: hover) and (pointer: fine)': {
      selectors: {
        '[data-actionable]:not([data-selected]):hover > &::before': { opacity: 1 }
      }
    }
  }
})

/** The title and description sit in a column; a header action sits to their right. */
export const header = style({
  display: 'grid',
  gridTemplateColumns: '1fr auto',
  columnGap: unit.x3,
  alignItems: 'start'
})

export const headerAction = style({ gridColumn: 2, gridRow: '1 / span 2' })

export const title = style([label.medium, { margin: 0, gridColumn: 1 }])

export const description = style([
  paragraph.small,
  { margin: 0, gridColumn: 1, color: colors.foreground.neutralFaded }
])

export const footer = style({ display: 'flex', alignItems: 'center', gap: unit.x2 })
