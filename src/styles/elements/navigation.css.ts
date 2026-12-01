import { style } from '@vanilla-extract/css'
import { vars } from '#/styles/token.css.ts'

export const nav = style({
  display: 'flex',
  minHeight: '4.5rem',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '1rem',
  maxWidth: '72rem',
  marginInline: 'auto',
  paddingInline: 'clamp(1rem, 4vw, 2rem)',
  borderBottom: `1px solid ${vars.color.border}`
})

export const brand = style({
  color: vars.color.text,
  fontSize: '1rem',
  fontWeight: 700,
  letterSpacing: '-0.02em',
  textDecoration: 'none'
})

export const links = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.25rem'
})

export const controls = style({
  display: 'flex',
  alignItems: 'center',
  gap: '1rem'
})

export const link = style({
  padding: '0.5rem 0.75rem',
  borderRadius: vars.radius.control,
  color: vars.color.muted,
  fontSize: '0.925rem',
  fontWeight: 550,
  textDecoration: 'none',
  transition: 'background-color 150ms ease, color 150ms ease',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.accentSoft,
      color: vars.color.accent
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.accent}`,
      outlineOffset: '2px'
    }
  }
})
