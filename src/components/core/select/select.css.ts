import { keyframes, style } from '@vanilla-extract/css'
import { colors } from '#/styles/colors.css.ts'
import { duration, easing, stroke, unit, zIndex } from '#/styles/tokens.css.ts'
import { groupLabel } from '../dropdown-menu/dropdown-menu.css.ts'

/**
 * Select styles, shared by the combobox. The trigger is the `control` box (a
 * select and a Button of one size are one height) and each option the `menuItem`
 * recipe; this file adds what sits in the trigger and the list panel. The panel
 * is as wide as the trigger, but never wider than the room the viewport leaves it
 * (a full-width trigger on a phone would push the page sideways), opens from its
 * side, and scales back on close. Reduced motion removes both animations. The
 * layer is `zIndex.fixed`, so a list opened from a dialog sits above the
 * dialog's overlay.
 */

const open = keyframes({
  from: { opacity: 0, transform: 'scale(0.95)' },
  to: { opacity: 1, transform: 'scale(1)' }
})

const close = keyframes({
  from: { opacity: 1, transform: 'scale(1)' },
  to: { opacity: 0, transform: 'scale(0.95)' }
})

/** The trigger is a button drawn as a box: its text sits at the start, its chevron at the end. */
export const trigger = style({
  width: '100%',
  justifyContent: 'space-between',
  textAlign: 'start',
  cursor: 'pointer',
  appearance: 'none'
})

/** The value truncates instead of widening the box. */
export const value = style({
  flex: '1 1 0',
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  selectors: {
    '&[data-placeholder-shown]': { color: colors.foreground.neutralFaded }
  }
})

export const chevron = style({
  display: 'flex',
  alignItems: 'center',
  flexShrink: 0,
  color: colors.foreground.neutralFaded,
  selectors: { '[data-disabled] &': { color: colors.foreground.disabled } }
})

export const listPanel = style({
  zIndex: zIndex.fixed,
  width: 'min(var(--kb-popper-anchor-width), var(--kb-popper-content-available-width))',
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

/** The list is the scroll box: Kobalte scrolls it to the focused option. */
export const listbox = style({
  display: 'flex',
  flexDirection: 'column',
  gap: unit.x1,
  boxSizing: 'border-box',
  margin: 0,
  padding: unit.x1,
  listStyle: 'none',
  maxHeight: `min(var(--kb-popper-content-available-height), calc(${unit.x1} * 90))`,
  overflowY: 'auto',
  outline: 'none'
})

/** An option's check mark, at the end of the row. */
export const indicator = style({ display: 'flex', alignItems: 'center', flexShrink: 0 })

/** A group label; a group after the first is set off by a hairline. */
export const section = style([
  groupLabel,
  {
    selectors: {
      '&:not(:first-child)': {
        marginBlockStart: unit.x1,
        paddingBlockStart: unit.x3,
        borderBlockStart: `${stroke.thin} solid ${colors.border.neutralFaded}`
      }
    }
  }
])
