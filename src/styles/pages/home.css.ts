import { style } from '@vanilla-extract/css'
import { colors } from '#/styles/colors.css.ts'
import {
  label,
  media,
  paragraph,
  radius,
  title as titleStyle,
  typography,
  unit
} from '#/styles/tokens.css.ts'
import { focusRing } from '#/styles/utils.css.ts'

const { foreground, background } = colors

export const page = style({
  maxWidth: '72rem',
  minHeight: 'calc(100vh - 4.5rem)',
  marginInline: 'auto',
  paddingBlock: unit.x10,
  paddingInline: unit.x4,
  '@media': {
    [media.medium]: { paddingBlock: `calc(${unit.x10} * 2)`, paddingInline: unit.x8 }
  }
})

export const hero = style({
  display: 'grid',
  gridTemplateColumns: '1fr',
  alignItems: 'center',
  gap: unit.x8,
  paddingBlock: unit.x6,
  '@media': {
    [media.medium]: {
      gridTemplateColumns: 'minmax(0, 1.2fr) minmax(10rem, 0.8fr)',
      gap: `calc(${unit.x10} * 2)`
    }
  }
})

export const content = style({
  maxWidth: '38rem'
})

/** Title/H3 on small screens, Title/H1 from the medium viewport. */
export const title = style([
  titleStyle.h3,
  {
    maxWidth: '11ch',
    margin: 0,
    color: foreground.neutral,
    '@media': { [media.medium]: typography.title.h1 }
  }
])

export const description = style([
  paragraph.large,
  {
    maxWidth: '54ch',
    marginTop: unit.x6,
    color: foreground.neutralFaded
  }
])

export const code = style({
  paddingInline: unit.x1,
  borderRadius: radius.small,
  backgroundColor: background.primaryFaded,
  color: foreground.primary,
  /** Monospace runs larger than the body font, so inline code sits a step smaller. */
  fontSize: '0.875em',
  overflowWrap: 'anywhere'
})

export const actions = style({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: `${unit.x3} ${unit.x4}`,
  marginTop: unit.x8
})

export const learnLink = style([
  label.medium,
  {
    display: 'inline-flex',
    alignItems: 'center',
    color: foreground.primary,
    textDecoration: 'underline',
    textUnderlineOffset: '0.2em',
    selectors: { '&:focus-visible': focusRing }
  }
])

export const artwork = style({
  display: 'grid',
  placeItems: 'center'
})

export const logo = style({
  display: 'block',
  width: 'min(100%, 11rem)',
  height: 'auto'
})
