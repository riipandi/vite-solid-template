import { style } from '@vanilla-extract/css'
import { vars } from '#/styles/token.css.ts'

export const page = style({
  maxWidth: '72rem',
  minHeight: 'calc(100vh - 4.5rem)',
  marginInline: 'auto',
  padding: 'clamp(3rem, 9vw, 7rem) clamp(1rem, 4vw, 2rem)'
})

export const hero = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.2fr) minmax(10rem, 0.8fr)',
  alignItems: 'center',
  gap: 'clamp(2.5rem, 8vw, 7rem)',
  paddingBlock: 'clamp(1.5rem, 4vw, 3rem)',
  '@media': {
    'screen and (max-width: 46rem)': {
      gridTemplateColumns: '1fr',
      gap: '2rem'
    }
  }
})

export const content = style({
  maxWidth: '38rem'
})

export const title = style({
  maxWidth: '11ch',
  margin: 0,
  color: vars.color.text,
  fontSize: 'clamp(3rem, 7.5vw, 5.75rem)',
  fontWeight: 700,
  letterSpacing: '-0.04em',
  lineHeight: 0.98
})

export const description = style({
  maxWidth: '54ch',
  margin: '1.5rem 0 0',
  color: vars.color.muted,
  fontSize: '1.05rem',
  lineHeight: 1.65
})

export const code = style({
  padding: '0.1em 0.3em',
  borderRadius: '0.25rem',
  backgroundColor: vars.color.accentSoft,
  color: vars.color.accent,
  fontSize: '0.88em',
  overflowWrap: 'anywhere'
})

export const actions = style({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '0.75rem 1rem',
  marginTop: '1.75rem'
})

export const learnLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  color: vars.color.accent,
  fontWeight: 600,
  textDecoration: 'underline',
  textUnderlineOffset: '0.2em',
  transition: 'color 150ms ease',
  selectors: {
    '&:hover': {
      color: vars.color.accentHover
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.accent}`,
      outlineOffset: '3px'
    }
  }
})

export const artwork = style({
  display: 'grid',
  placeItems: 'center'
})

export const logo = style({
  display: 'block',
  width: 'min(100%, 11rem)',
  height: 'auto'
})

export const counterButton = style({
  minHeight: '2.75rem',
  padding: '0.65rem 1rem',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.control,
  backgroundColor: 'transparent',
  color: vars.color.text,
  font: 'inherit',
  fontSize: '0.925rem',
  fontWeight: 600,
  cursor: 'pointer',
  transition: 'background-color 150ms ease, border-color 150ms ease',
  selectors: {
    '&:hover': {
      borderColor: vars.color.accent,
      backgroundColor: vars.color.accentSoft
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.accent}`,
      outlineOffset: '2px'
    }
  }
})
