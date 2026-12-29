import { keyframes, style } from '@vanilla-extract/css'
import { duration, easing } from '#/styles/tokens.css.ts'

/**
 * Collapsible content slides open and closed by animating its height, with a
 * fade. Kobalte measures the content and exposes the height as
 * `--kb-collapsible-content-height`. Reduced motion removes both animations.
 * The accordion's content is a collapsible's, so it reuses this class.
 */

const open = keyframes({
  from: { height: 0, opacity: 0 },
  to: { height: 'var(--kb-collapsible-content-height)', opacity: 1 }
})

const close = keyframes({
  from: { height: 'var(--kb-collapsible-content-height)', opacity: 1 },
  to: { height: 0, opacity: 0 }
})

export const content = style({
  overflow: 'hidden',
  selectors: {
    '&[data-expanded]': { animation: `${open} ${duration.medium} ${easing.standard}` },
    '&[data-closed]': { animation: `${close} ${duration.medium} ${easing.standard}` }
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
