import { createVar, keyframes, style } from '@vanilla-extract/css'
import { type RecipeVariants, recipe } from '@vanilla-extract/recipes'
import { colors } from '#/styles/colors.css.ts'
import { duration, easing, radius, unit } from '#/styles/tokens.css.ts'

/**
 * Progress styles: the track is `background.neutral`, the fill takes `color`.
 * Kobalte sets `--kb-progress-fill-width` on the fill; while indeterminate
 * (`[data-indeterminate]`) the fill is a bar that slides across the track,
 * and under reduced motion it stays as a static half bar.
 */

const trackColor = createVar()
const fillColor = createVar()

const slide = keyframes({
  from: { transform: 'translateX(-100%)' },
  to: { transform: 'translateX(200%)' }
})

export const progress = recipe({
  base: {
    overflow: 'hidden',
    borderRadius: radius.small,
    backgroundColor: trackColor,
    vars: { [trackColor]: colors.background.neutral }
  },
  variants: {
    size: {
      small: { height: unit.x1 },
      medium: { height: unit.x2 }
    },
    color: {
      neutral: { vars: { [fillColor]: colors.foreground.neutralFaded } },
      primary: { vars: { [fillColor]: colors.background.primary } },
      critical: { vars: { [fillColor]: colors.background.critical } },
      warning: { vars: { [fillColor]: colors.background.warning } },
      positive: { vars: { [fillColor]: colors.background.positive } },
      media: {
        vars: {
          [trackColor]: `color-mix(in srgb, ${colors.white} 24%, transparent)`,
          [fillColor]: colors.white
        }
      }
    }
  },
  defaultVariants: { size: 'medium', color: 'primary' }
})

export type ProgressVariants = NonNullable<RecipeVariants<typeof progress>>

export const track = style({ height: '100%' })

export const fill = style({
  width: 'var(--kb-progress-fill-width)',
  height: '100%',
  borderRadius: radius.small,
  backgroundColor: fillColor,
  transitionProperty: 'width, background-color',
  transitionDuration: duration.medium,
  transitionTimingFunction: easing.decelerate,
  selectors: {
    '[data-indeterminate] > &': { width: '50%', animation: `${slide} 1.4s ease-in-out infinite` }
  },
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      transitionDuration: '0s',
      selectors: { '[data-indeterminate] > &': { animation: 'none' } }
    }
  }
})
