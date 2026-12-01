import { createVar, style } from '@vanilla-extract/css'
import { type RecipeVariants, recipe } from '@vanilla-extract/recipes'
import { colors } from '#/styles/colors.css.ts'
import { stroke, unit } from '#/styles/tokens.css.ts'

/**
 * A line that grows from both sides of an optional label. The lines are
 * `::before` and `::after`; `contentPosition` drops one of them so the label
 * sits at the start or the end, and a vertical divider hides the label.
 */

const lineColor = createVar()
const line = { flexGrow: 1, background: lineColor }

export const divider = recipe({
  base: {
    display: 'flex',
    alignItems: 'center',
    gap: unit.x2,
    width: '100%',
    verticalAlign: 'top',
    vars: { [lineColor]: colors.border.neutralFaded },
    '::before': { ...line, content: '""', height: stroke.thin },
    '::after': { ...line, height: stroke.thin }
  },
  variants: {
    color: {
      neutralFaded: {},
      neutral: { vars: { [lineColor]: colors.border.neutral } }
    },
    /** Only a divider with a label takes one; without it a single line is drawn. */
    contentPosition: {
      start: { '::before': { content: 'none' }, '::after': { content: '""' } },
      center: { '::after': { content: '""' } },
      end: {}
    },
    vertical: {
      true: {
        display: 'inline-flex',
        flexDirection: 'column',
        width: 'auto',
        minHeight: '100%',
        '::before': { content: '""', width: stroke.thin, height: 'auto' },
        '::after': { content: 'none', width: stroke.thin, height: 'auto' }
      }
    },
    /** Takes no space, so it can act as a border of the component around it. */
    blank: {
      true: { position: 'relative', marginBlockStart: `calc(${stroke.thin} * -1)` }
    }
  },
  compoundVariants: [
    {
      variants: { vertical: true, blank: true },
      style: { marginBlockStart: 0, marginInlineStart: `calc(${stroke.thin} * -1)` }
    }
  ],
  defaultVariants: { color: 'neutralFaded' }
})

export type DividerVariants = NonNullable<RecipeVariants<typeof divider>>

/** The label of a vertical divider has no room, so it is not drawn. */
export const label = style({
  selectors: { '[data-orientation="vertical"] > &': { display: 'none' } }
})
