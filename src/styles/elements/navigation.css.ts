import { style } from '@vanilla-extract/css'
import { colors } from '#/styles/colors.css.ts'
import { duration, easing, label, media, radius, unit } from '#/styles/tokens.css.ts'
import { focusRing } from '#/styles/utils.css.ts'

const { foreground, background, border } = colors

export const nav = style({
  display: 'flex',
  minHeight: '4.5rem',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: unit.x4,
  maxWidth: '72rem',
  marginInline: 'auto',
  paddingInline: unit.x4,
  borderBottom: `1px solid ${border.neutralFaded}`,
  '@media': { [media.medium]: { paddingInline: unit.x8 } }
})

export const brand = style([
  label.medium,
  {
    color: foreground.neutral,
    textDecoration: 'none',
    selectors: { '&:focus-visible': focusRing }
  }
])

export const link = style([
  label.small,
  {
    paddingBlock: unit.x2,
    paddingInline: unit.x3,
    borderRadius: radius.medium,
    color: foreground.neutralFaded,
    textDecoration: 'none',
    transitionProperty: 'background-color, color',
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.standard,
    selectors: {
      '&:hover': {
        backgroundColor: background.neutralFaded,
        color: foreground.neutral
      },
      '&:focus-visible': focusRing
    }
  }
])
