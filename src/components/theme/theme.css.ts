import { style } from '@vanilla-extract/css'
import { vars } from '#/styles/token.css.ts'

export const button = style({
  width: '2.5rem',
  padding: 0,
  borderRadius: vars.radius.control,
  color: vars.color.muted
})

export const icon = style({
  width: '1.25rem',
  height: '1.25rem',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
})
