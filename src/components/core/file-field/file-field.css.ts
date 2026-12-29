import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '#/styles/colors.css.ts'
import { duration, easing, label, paragraph, radius, stroke, unit } from '#/styles/tokens.css.ts'
import { focusRing } from '#/styles/utils.css.ts'

/**
 * File field styles. The dropzone is a dashed box that turns primary while a
 * file is dragged over it (Kobalte's `data-dragging="true"`). A disabled field
 * (`[data-disabled]` on the root) keeps the hint readable and only changes the
 * cursor and the dashed border: fading the whole box drops the hint below 4.5:1.
 * `inline` drops the box so the trigger sits in the flow, and `headless` keeps
 * only the drop behaviour.
 */

export const dropzone = recipe({
  base: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: unit.x2,
    boxSizing: 'border-box',
    textAlign: 'center',
    transitionProperty: 'background-color, border-color',
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.standard,
    selectors: {
      '&:focus-visible': focusRing,
      '[data-disabled] &': { cursor: 'not-allowed' }
    }
  },
  variants: {
    variant: {
      outline: {
        padding: unit.x6,
        border: `${stroke.thin} dashed ${colors.border.neutral}`,
        borderRadius: radius.large,
        selectors: {
          '&[data-dragging="true"]': {
            backgroundColor: colors.background.primaryHighlightedFaded,
            borderColor: colors.border.primary
          },
          '[data-disabled] &': { borderColor: colors.border.disabled }
        }
      },
      headless: {}
    },
    inline: { true: { display: 'inline-flex', padding: 0, border: 'none' } }
  },
  defaultVariants: { variant: 'outline' }
})

export const list = style({
  display: 'flex',
  flexDirection: 'column',
  gap: unit.x2,
  margin: 0,
  padding: 0,
  listStyle: 'none'
})

export const item = style({
  display: 'flex',
  alignItems: 'center',
  gap: unit.x3,
  padding: unit.x2,
  border: `${stroke.thin} solid ${colors.border.neutralFaded}`,
  borderRadius: radius.medium
})

export const preview = style({
  width: unit.x10,
  height: unit.x10,
  flexShrink: 0,
  borderRadius: radius.small,
  objectFit: 'cover'
})

export const name = style([
  label.small,
  { flex: '1 1 0', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }
])

export const size = style([paragraph.xsmall, { color: colors.foreground.neutralFaded }])
