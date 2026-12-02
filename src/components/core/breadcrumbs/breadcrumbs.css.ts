import { createVar, style, styleVariants } from '@vanilla-extract/css'
import { colors } from '#/styles/colors.css.ts'
import { label, unit } from '#/styles/tokens.css.ts'

/**
 * Breadcrumbs styles. The trail is a row of items; each item holds its link and
 * the separator that follows it, and the last item's separator is hidden. The
 * current page is plain text in the neutral colour; the others are links in the
 * faded neutral colour (or primary).
 */

const itemColor = createVar()

export const root = styleVariants({
  neutral: { vars: { [itemColor]: colors.foreground.neutralFaded } },
  primary: { vars: { [itemColor]: colors.foreground.primary } }
})

export const list = style([
  label.small,
  {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: unit.x2,
    margin: 0,
    padding: 0,
    listStyle: 'none'
  }
])

export const item = style({
  display: 'flex',
  alignItems: 'center',
  gap: unit.x2,
  color: itemColor
})

/** The separator that follows an item; the last item has none. */
export const separator = style({
  display: 'inline-flex',
  alignItems: 'center',
  color: colors.foreground.neutralFaded,
  selectors: { 'li:last-child > &': { display: 'none' } }
})

/** The current page. */
export const current = style({ color: colors.foreground.neutral })
