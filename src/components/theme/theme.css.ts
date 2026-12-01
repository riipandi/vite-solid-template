import { fallbackVar, keyframes, style } from '@vanilla-extract/css'
import { vars } from '#/styles/token.css.ts'

const iconEnter = keyframes({
  '0%': { opacity: 0, transform: 'scale(0.88) rotate(-12deg)' },
  '100%': { opacity: 1, transform: 'scale(1) rotate(0)' }
})

export const button = style({
  width: '2.5rem',
  padding: 0,
  borderRadius: vars.radius.control,
  color: fallbackVar(vars.color.muted, '#626b65')
})

export const icon = style({
  width: '1.25rem',
  height: '1.25rem',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  animation: `${iconEnter} 160ms ease-out both`,
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animation: 'none'
    }
  }
})
