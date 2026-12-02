import { style } from '@vanilla-extract/css'
import { colors } from '#/styles/colors.css.ts'
import { focusRing } from '#/styles/utils.css.ts'

/**
 * Combobox styles. The box is the shared `control` recipe and the input the text
 * field's, so a combobox and a text field of one size are one height; the list is
 * the select's panel. This file adds the trigger button at the end of the box.
 */

/** The button that opens the list: not a tab stop, so the input is the one stop. */
export const toggle = style({
  display: 'flex',
  alignItems: 'center',
  flexShrink: 0,
  padding: 0,
  border: 'none',
  background: 'none',
  color: colors.foreground.neutralFaded,
  cursor: 'pointer',
  selectors: {
    '&:focus-visible': focusRing,
    '[data-disabled] &': { color: colors.foreground.disabled, cursor: 'not-allowed' }
  }
})
