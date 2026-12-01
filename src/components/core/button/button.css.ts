import { componentStateStyles } from '@kobalte/vanilla-extract'
import { style, styleVariants } from '@vanilla-extract/css'
import { vars } from '#/styles/token.css.ts'

export const button = style([
  {
    appearance: 'none',
    display: 'inline-flex',
    minHeight: '2.5rem',
    alignItems: 'center',
    justifyContent: 'center',
    paddingInline: '1rem',
    border: '1px solid transparent',
    borderRadius: vars.radius.control,
    outline: 'none',
    font: 'inherit',
    fontSize: '0.925rem',
    fontWeight: 600,
    lineHeight: 1,
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'background-color 150ms ease, border-color 150ms ease, color 150ms ease',
    selectors: {
      '&:focus-visible': {
        outline: `2px solid ${vars.color.accent}`,
        outlineOffset: '3px'
      }
    }
  },
  componentStateStyles({
    disabled: {
      cursor: 'not-allowed',
      opacity: 0.55
    }
  })
])

export const variants = styleVariants({
  primary: {
    backgroundColor: vars.color.accent,
    color: vars.color.surface,
    selectors: {
      '&:hover:not([data-disabled]), &:active:not([data-disabled])': {
        backgroundColor: vars.color.accentHover
      }
    }
  },
  secondary: {
    backgroundColor: vars.color.accentSoft,
    color: vars.color.text,
    selectors: {
      '&:hover:not([data-disabled]), &:active:not([data-disabled])': {
        borderColor: vars.color.border
      }
    }
  },
  outline: {
    borderColor: vars.color.border,
    backgroundColor: 'transparent',
    color: vars.color.text,
    selectors: {
      '&:hover:not([data-disabled]), &:active:not([data-disabled])': {
        backgroundColor: vars.color.accentSoft
      }
    }
  },
  ghost: {
    backgroundColor: 'transparent',
    color: vars.color.text,
    selectors: {
      '&:hover:not([data-disabled]), &:active:not([data-disabled])': {
        backgroundColor: vars.color.accentSoft
      }
    }
  },
  destructive: {
    backgroundColor: vars.color.danger,
    color: vars.color.surface,
    selectors: {
      '&:hover:not([data-disabled]), &:active:not([data-disabled])': {
        backgroundColor: vars.color.dangerHover
      }
    }
  }
})
