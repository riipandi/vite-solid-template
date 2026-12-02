import { componentStateStyles } from '@kobalte/vanilla-extract'
import { style } from '@vanilla-extract/css'
import { colors } from '#/styles/colors.css.ts'
import { duration, easing, label, paragraph, radius, stroke, unit } from '#/styles/tokens.css.ts'
import { focusRing } from '#/styles/utils.css.ts'

/**
 * Accordion styles. Each item is a collapsible section under a hairline; the
 * trigger is a full-width row with a chevron that turns when the item is open.
 * State comes from Kobalte's data attributes on the trigger.
 */

export const item = style({
  borderBlockEnd: `${stroke.thin} solid ${colors.border.neutralFaded}`
})

/** Kobalte renders the header as an `h3`; the trigger inside it carries the type. */
export const header = style({ margin: 0, font: 'inherit' })

export const trigger = style([
  label.medium,
  {
    display: 'flex',
    alignItems: 'center',
    gap: unit.x2,
    width: '100%',
    boxSizing: 'border-box',
    paddingBlock: unit.x3,
    paddingInline: 0,
    border: 'none',
    borderRadius: radius.small,
    background: 'none',
    color: colors.foreground.neutral,
    textAlign: 'start',
    cursor: 'pointer',
    WebkitTapHighlightColor: 'transparent',
    selectors: { '&:focus-visible': focusRing, '&[data-start]': { flexDirection: 'row-reverse' } }
  },
  componentStateStyles({
    disabled: { color: colors.foreground.disabled, cursor: 'not-allowed' }
  })
])

export const triggerText = style({ flexGrow: 1, minWidth: 0 })

/** The chevron turns half a circle while the item is open. */
export const chevron = style({
  flexShrink: 0,
  transitionProperty: 'transform',
  transitionDuration: duration.fast,
  transitionTimingFunction: easing.standard,
  selectors: { '[data-expanded] > &': { transform: 'rotate(180deg)' } },
  '@media': { '(prefers-reduced-motion: reduce)': { transitionDuration: '0s' } }
})

export const panel = style([
  paragraph.small,
  { paddingBlockEnd: unit.x3, color: colors.foreground.neutral }
])
