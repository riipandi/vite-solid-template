import { style } from '@vanilla-extract/css'
import { colors } from '#/styles/colors.css.ts'
import {
  fontWeight,
  label,
  media,
  paragraph,
  title as titleStyle,
  typography,
  unit
} from '#/styles/tokens.css.ts'
import { focusRing } from '#/styles/utils.css.ts'

const { foreground } = colors

export const page = style({
  display: 'flex',
  minHeight: 'calc(100vh - 4.5rem)',
  alignItems: 'center',
  maxWidth: '68rem',
  marginInline: 'auto',
  paddingBlock: unit.x10,
  paddingInline: unit.x4,
  '@media': { [media.medium]: { paddingInline: unit.x8 } }
})

export const content = style({
  maxWidth: '36rem'
})

export const status = style([
  titleStyle.h1,
  {
    margin: 0,
    color: foreground.primary
  }
])

/** Title/H4 on small screens, Title/H3 from the medium viewport. */
export const title = style([
  titleStyle.h4,
  {
    marginTop: unit.x6,
    color: foreground.neutral,
    '@media': { [media.medium]: typography.title.h3 }
  }
])

export const description = style([
  paragraph.medium,
  {
    maxWidth: '56ch',
    marginTop: unit.x4,
    color: foreground.neutralFaded
  }
])

const link = {
  textDecoration: 'underline',
  textUnderlineOffset: '0.2em',
  selectors: { '&:focus-visible': focusRing }
} as const

/** Inline in the description, so it keeps the paragraph size. */
export const docsLink = style({
  ...link,
  color: foreground.neutral,
  fontWeight: fontWeight.medium,
  selectors: {
    ...link.selectors,
    '&:hover': { color: foreground.primary }
  }
})

export const homeLink = style([
  label.medium,
  {
    ...link,
    display: 'inline-block',
    marginTop: unit.x6,
    color: foreground.primary
  }
])
