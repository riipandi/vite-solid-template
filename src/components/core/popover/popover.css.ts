import { keyframes, style } from '@vanilla-extract/css'
import { colors } from '#/styles/colors.css.ts'
import { duration, easing, label, paragraph, unit, zIndex } from '#/styles/tokens.css.ts'

/**
 * Popover styles. The panel wears the `surface` recipe (overlay elevation); this
 * file adds its size, the open and close animations, and the title row. The panel
 * opens from the trigger's side, scaling up from Kobalte's computed origin, and
 * scales back on close. Reduced motion removes both animations.
 *
 * The layer is `zIndex.fixed`, not `absolute`: a popover opened from a dialog
 * must sit above the dialog's overlay.
 */

const open = keyframes({
  from: { opacity: 0, transform: 'scale(0.92)' },
  to: { opacity: 1, transform: 'scale(1)' }
})

const close = keyframes({
  from: { opacity: 1, transform: 'scale(1)' },
  to: { opacity: 0, transform: 'scale(0.92)' }
})

export const content = style({
  zIndex: zIndex.fixed,
  minWidth: `calc(${unit.x1} * 55)`,
  maxWidth: `min(calc(${unit.x1} * 90), calc(100vw - ${unit.x4}))`,
  maxHeight: 'var(--kb-popper-content-available-height)',
  overflow: 'auto',
  transformOrigin: 'var(--kb-popover-content-transform-origin)',
  outline: 'none',
  selectors: {
    '&[data-expanded]': { animation: `${open} ${duration.fast} ${easing.decelerate}` },
    '&[data-closed]': { animation: `${close} ${duration.fast} ${easing.accelerate}` }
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

export const heading = style([label.medium, { margin: 0, color: colors.foreground.neutral }])

export const description = style([
  paragraph.small,
  { margin: 0, color: colors.foreground.neutralFaded }
])
