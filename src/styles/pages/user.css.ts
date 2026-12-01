import { style } from '@vanilla-extract/css'
import { colors } from '#/styles/colors.css.ts'
import {
  duration,
  easing,
  label,
  media,
  paragraph,
  title,
  typography,
  unit
} from '#/styles/tokens.css.ts'
import { focusRing } from '#/styles/utils.css.ts'

const { foreground, border } = colors
const divider = `1px solid ${border.neutralFaded}`

export const page = style({
  maxWidth: '52rem',
  minHeight: 'calc(100vh - 4.5rem)',
  marginInline: 'auto',
  paddingBlock: unit.x10,
  paddingInline: unit.x4,
  '@media': {
    [media.medium]: { paddingBlock: `calc(${unit.x10} * 2)`, paddingInline: unit.x8 }
  }
})

/** Title/H4 on small screens, Title/H2 from the medium viewport. */
export const heading = style([
  title.h4,
  {
    marginBottom: unit.x8,
    color: foreground.neutral,
    '@media': { [media.medium]: typography.title.h2 }
  }
])

export const list = style({
  margin: 0,
  padding: 0,
  listStyle: 'none',
  borderTop: divider
})

export const userLink = style([
  label.medium,
  {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBlock: unit.x4,
    borderBottom: divider,
    color: foreground.neutral,
    textDecoration: 'none',
    transitionProperty: 'color, padding',
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.standard,
    selectors: {
      '&:hover': { paddingInline: unit.x1_5, color: foreground.primary },
      '&:focus-visible': focusRing
    }
  }
])

export const profile = style({
  display: 'grid',
  gridTemplateColumns: 'auto minmax(0, 1fr)',
  alignItems: 'center',
  gap: unit.x4,
  paddingBlock: unit.x6,
  borderTop: divider,
  borderBottom: divider
})

export const userId = style([
  label.small,
  {
    minWidth: unit.x10,
    color: foreground.neutralFaded,
    fontVariantNumeric: 'tabular-nums'
  }
])

/** Title/H5 on small screens, Title/H4 from the medium viewport. */
export const name = style([
  title.h5,
  {
    margin: 0,
    color: foreground.neutral,
    '@media': { [media.medium]: typography.title.h4 }
  }
])

export const role = style([
  paragraph.medium,
  {
    marginTop: unit.x2,
    color: foreground.neutralFaded
  }
])

export const nextLink = style([
  label.medium,
  {
    display: 'inline-block',
    marginTop: unit.x6,
    color: foreground.primary,
    textDecoration: 'underline',
    textUnderlineOffset: '0.2em',
    selectors: { '&:focus-visible': focusRing }
  }
])
