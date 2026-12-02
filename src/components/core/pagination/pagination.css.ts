import { globalStyle, style } from '@vanilla-extract/css'
import { colors } from '#/styles/colors.css.ts'
import { unit } from '#/styles/tokens.css.ts'

/**
 * Pagination styles. Kobalte renders the root as a `nav` around a `ul` of items;
 * the list becomes a row, and the page buttons keep their figures the same width
 * so the row does not shift as the page changes.
 */

export const root = style({})

globalStyle(`${root} > ul`, {
  display: 'flex',
  alignItems: 'center',
  gap: unit.x1,
  margin: 0,
  padding: 0,
  listStyle: 'none'
})

export const page = style({ fontVariantNumeric: 'tabular-nums' })

export const ellipsis = style({
  display: 'flex',
  justifyContent: 'center',
  width: `calc(${unit.x1} * 7)`,
  color: colors.foreground.neutralFaded
})
