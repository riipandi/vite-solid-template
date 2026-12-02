import { keyframes, style } from '@vanilla-extract/css'
import { duration, easing } from '#/styles/tokens.css.ts'

/**
 * Collapsible content slides open by animating its height, with a fade. Kobalte
 * measures the content and exposes the height as `--kb-collapsible-content-height`.
 * It unmounts the content the moment the section closes (its presence has no
 * exit duration under Solid 2), so only the opening is animated. Reduced motion
 * removes the animation. The accordion's content is a collapsible's, so it
 * reuses this class.
 */

const open = keyframes({
  from: { height: 0, opacity: 0 },
  to: { height: 'var(--kb-collapsible-content-height)', opacity: 1 }
})

export const content = style({
  overflow: 'hidden',
  selectors: {
    '&[data-expanded]': { animation: `${open} ${duration.medium} ${easing.standard}` }
  },
  '@media': {
    '(prefers-reduced-motion: reduce)': { selectors: { '&[data-expanded]': { animation: 'none' } } }
  }
})
