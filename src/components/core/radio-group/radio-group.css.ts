import { style } from '@vanilla-extract/css'
import { radius } from '#/styles/tokens.css.ts'
import { choiceControl, choiceLineHeight } from '../checkbox/checkbox.css.ts'

/**
 * Radio styles. A radio is the checkbox's box, round, with a dot that is 40% of
 * the box; the rest (sizes, states, focus ring) comes from the checkbox
 * stylesheet.
 */

export const radioControl = style([choiceControl, { borderRadius: radius.circular }])

export const dot = style({
  width: `calc(${choiceLineHeight} * 0.4)`,
  height: `calc(${choiceLineHeight} * 0.4)`,
  borderRadius: radius.circular,
  backgroundColor: 'currentcolor'
})
