import { keyframes, style } from '@vanilla-extract/css'
import { colors } from '#/styles/colors.css.ts'
import { duration, easing, paragraph, stroke, unit, zIndex } from '#/styles/tokens.css.ts'

/**
 * Menu styles, shared by the dropdown menu and the context menu. The panel wears
 * the `surface` recipe (overlay elevation) and each row the `menuItem` recipe;
 * this file adds the panel's size, layout, and open animation, the parts a row
 * is built from, and the group label and separator. The panel opens from the
 * trigger's side and scales back on close. Reduced motion removes both
 * animations.
 *
 * The layer is `zIndex.fixed`, so a menu opened from a dialog sits above the
 * dialog's overlay; a sub-menu portals later and so stacks above its parent.
 */

const open = keyframes({
  from: { opacity: 0, transform: 'scale(0.95)' },
  to: { opacity: 1, transform: 'scale(1)' }
})

const close = keyframes({
  from: { opacity: 1, transform: 'scale(1)' },
  to: { opacity: 0, transform: 'scale(0.95)' }
})

/** The panel: also the scroll box, since Kobalte scrolls the content to the focused row. */
export const panel = style({
  zIndex: zIndex.fixed,
  display: 'flex',
  flexDirection: 'column',
  gap: unit.x1,
  minWidth: `calc(${unit.x1} * 50)`,
  maxWidth: `min(calc(${unit.x1} * 90), calc(100vw - ${unit.x4}))`,
  maxHeight: 'var(--kb-popper-content-available-height)',
  padding: unit.x1,
  overflowY: 'auto',
  outline: 'none',
  transformOrigin: 'var(--kb-popper-content-transform-origin)',
  selectors: {
    '&[data-expanded]': { animation: `${open} ${duration.fast} ${easing.decelerate}` },
    '&[data-closed]': { animation: `${close} ${duration.fast} ${easing.accelerate}` }
  },
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      selectors: {
        '&[data-expanded]': { animation: 'none' },
        '&[data-closed]': { animation: 'none' }
      }
    }
  }
})

/** A sub-menu trigger stays marked while its sub-menu is open and the focus is inside it. */
export const item = style({
  selectors: {
    '&[data-expanded]': { backgroundColor: colors.background.neutralHighlightedFaded }
  }
})

/** The row's text; Kobalte takes the typeahead text and the accessible name from it. */
export const itemLabel = style({ flex: '1 1 auto', minWidth: 0 })

/** A glyph, a slot, or an end element on a row. */
export const itemAdornment = style({
  display: 'flex',
  alignItems: 'center',
  flexShrink: 0,
  color: colors.foreground.neutralFaded
})

/** The check or dot slot of a checkable row: always reserved, so the labels in a group line up. */
export const indicatorSlot = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0
})

/** The sub-menu chevron points the other way in a right-to-left page. */
export const subChevron = style({
  selectors: { '[dir="rtl"] &': { transform: 'scaleX(-1)' } }
})

/** A group of rows: one flex column with the panel's gap. */
export const group = style({ display: 'flex', flexDirection: 'column', gap: unit.x1 })

export const groupLabel = style([
  paragraph.xsmall,
  {
    paddingBlock: unit.x1,
    paddingInline: unit.x3,
    color: colors.foreground.neutralFaded,
    userSelect: 'none'
  }
])

export const separator = style({
  flexShrink: 0,
  margin: 0,
  border: 'none',
  borderBlockStart: `${stroke.thin} solid ${colors.border.neutralFaded}`
})
