import { keyframes, style } from '@vanilla-extract/css'
import { duration, easing } from '#/styles/tokens.css.ts'

const iconEnter = keyframes({
  '0%': { opacity: 0, transform: 'scale(0.88) rotate(-12deg)' },
  '100%': { opacity: 1, transform: 'scale(1) rotate(0)' }
})

export const icon = style({
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  animation: `${iconEnter} ${duration.fast} ${easing.decelerate} both`,
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animation: 'none'
    }
  }
})
