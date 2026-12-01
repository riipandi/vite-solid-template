import { style } from '@vanilla-extract/css'
import { type RecipeVariants, recipe } from '@vanilla-extract/recipes'
import { colors } from '#/styles/colors.css.ts'
import { label, paragraph, radius, stroke, unit } from '#/styles/tokens.css.ts'
import type { ColorRole } from '#/styles/types.ts'

/**
 * Alert styles: `color` picks the faded background and border, and `bleed`
 * squares the box off so it can span its container's padding.
 */

const hues: ColorRole[] = ['neutral', 'primary', 'critical', 'warning', 'positive']

export const alert = recipe({
  base: {
    display: 'flex',
    gap: unit.x3,
    boxSizing: 'border-box',
    padding: unit.x4,
    border: `${stroke.thin} solid transparent`,
    borderRadius: radius.large,
    color: colors.foreground.neutral
  },
  variants: {
    color: Object.fromEntries(
      hues.map((hue) => [
        hue,
        {
          backgroundColor: colors.background[`${hue}Faded` as const],
          borderColor: colors.border[`${hue}Faded` as const]
        }
      ])
    ) as Record<ColorRole, object>,
    /** The box runs edge to edge: no side borders and no rounding. */
    bleed: {
      true: { borderRadius: 0, borderInlineWidth: 0 }
    }
  },
  defaultVariants: { color: 'neutral' }
})

export type AlertVariants = NonNullable<RecipeVariants<typeof alert>>

/** As tall as one line of body text, so a glyph centres on the first line. */
export const icon = style({ display: 'flex', alignItems: 'center', height: '1.25rem' })

export const body = style({
  display: 'flex',
  flexDirection: 'column',
  flexGrow: 1,
  minWidth: 0,
  gap: unit.x2
})

export const bodyInline = style({ flexDirection: 'row', gap: unit.x4 })

export const message = style({
  flexGrow: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: unit.x1
})
export const messageInline = style({ display: 'block' })

export const title = style([label.small])
export const description = style([paragraph.small])

export const actions = style([label.small, { display: 'flex', flexWrap: 'wrap', gap: unit.x3 }])
