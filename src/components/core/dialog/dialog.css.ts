import { keyframes, style } from '@vanilla-extract/css'
import { colors } from '#/styles/colors.css.ts'
import { duration, easing, paragraph, title, unit, zIndex } from '#/styles/tokens.css.ts'

/**
 * Dialog styles. A fixed backdrop dims the page, and a fixed positioner above it
 * scrolls when the dialog is taller than the window and centres the panel
 * otherwise (`margin: auto` on the panel centres it without clipping the top
 * when it overflows). The panel wears the `surface` recipe. The backdrop fades
 * in and the panel rises into place; both reverse on close. Reduced motion
 * removes the animations. The drawer reuses the backdrop, the title, and the
 * description, and keeps its own close transition.
 */

const fade = keyframes({ from: { opacity: 0 }, to: { opacity: 1 } })
const fadeOut = keyframes({ from: { opacity: 1 }, to: { opacity: 0 } })

const rise = keyframes({
  from: { opacity: 0, transform: `translateY(${unit.x4})` },
  to: { opacity: 1, transform: 'translateY(0)' }
})

const sink = keyframes({
  from: { opacity: 1, transform: 'translateY(0)' },
  to: { opacity: 0, transform: `translateY(${unit.x4})` }
})

export const backdrop = style({
  position: 'fixed',
  inset: 0,
  zIndex: zIndex.fixed,
  backgroundColor: `color-mix(in srgb, ${colors.black} 70%, transparent)`
})

export const overlay = style([
  backdrop,
  {
    selectors: {
      '&[data-expanded]': { animation: `${fade} ${duration.medium} ${easing.decelerate}` },
      '&[data-closed]': { animation: `${fadeOut} ${duration.medium} ${easing.accelerate}` }
    },
    '@media': {
      '(prefers-reduced-motion: reduce)': {
        selectors: {
          '&[data-expanded]': { animation: 'none' },
          '&[data-closed]': { animation: 'none' }
        }
      }
    }
  }
])

/** Kobalte makes the page inert while a modal dialog is open; the positioner takes the pointer back so it can scroll. */
export const positioner = style({
  position: 'fixed',
  inset: 0,
  zIndex: zIndex.fixed,
  display: 'flex',
  boxSizing: 'border-box',
  padding: unit.x4,
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  pointerEvents: 'auto'
})

export const panel = style({
  position: 'relative',
  boxSizing: 'border-box',
  margin: 'auto',
  width: `calc(${unit.x1} * 100)`,
  maxWidth: '100%',
  outline: 'none',
  overflowWrap: 'anywhere',
  selectors: {
    '&[data-expanded]': { animation: `${rise} ${duration.medium} ${easing.decelerate}` },
    '&[data-closed]': { animation: `${sink} ${duration.medium} ${easing.accelerate}` }
  },
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      selectors: {
        '&[data-expanded]': { animation: 'none' },
        '&[data-closed]': { animation: 'none' }
      }
    }
  }
})

export const heading = style([title.h6, { margin: 0 }])

export const description = style([
  paragraph.small,
  { margin: 0, color: colors.foreground.neutralFaded }
])
