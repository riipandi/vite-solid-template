import { keyframes, style } from '@vanilla-extract/css'
import { duration, easing, paragraph, unit, zIndex } from '#/styles/tokens.css.ts'

/**
 * Tooltip styles. The bubble wears the inverted `surface` (the other colour
 * mode, as Reshaped's tooltip does); this file adds its size and the open
 * animation. It opens from the trigger's side and scales back on close. Reduced
 * motion removes both animations. The layer is `zIndex.fixed` so a tooltip
 * inside a dialog sits above its overlay.
 */

const open = keyframes({
  from: { opacity: 0, transform: 'scale(0.92)' },
  to: { opacity: 1, transform: 'scale(1)' }
})

const close = keyframes({
  from: { opacity: 1, transform: 'scale(1)' },
  to: { opacity: 0, transform: 'scale(0.92)' }
})

export const content = style([
  paragraph.xsmall,
  {
    zIndex: zIndex.fixed,
    paddingBlock: unit.x1,
    paddingInline: unit.x2,
    maxWidth: `min(calc(${unit.x1} * 90), calc(100vw - ${unit.x4}))`,
    overflowWrap: 'anywhere',
    transformOrigin: 'var(--kb-tooltip-content-transform-origin)',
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
  }
])
