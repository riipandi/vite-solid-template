import { createVar, keyframes } from '@vanilla-extract/css'
import { type RecipeVariants, recipe } from '@vanilla-extract/recipes'
import { colors } from '#/styles/colors.css.ts'
import { radius, unit } from '#/styles/tokens.css.ts'

/**
 * A placeholder block that pulses between two opacities, fainter in dark mode.
 * Dark tokens exist only on `:root`, so dark mode is read from the same two
 * selectors `colors.css.ts` uses.
 */

const opacityStart = createVar()
const opacityEnd = createVar()

const pulse = keyframes({
  '0%': { opacity: opacityStart },
  '50%': { opacity: opacityEnd },
  '100%': { opacity: opacityStart }
})

const darkOpacity = { vars: { [opacityStart]: '0.3', [opacityEnd]: '0.2' } }

export const skeleton = recipe({
  base: {
    minHeight: unit.x5,
    backgroundColor: colors.background.neutral,
    animation: `${pulse} 2.5s ease-in-out infinite`,
    vars: { [opacityStart]: '0.5', [opacityEnd]: '0.25' },
    selectors: { ':root[data-theme="dark"] &': darkOpacity },
    '@media': {
      '(prefers-color-scheme: dark)': {
        selectors: { ':root:not([data-theme]) &': darkOpacity }
      },
      '(prefers-reduced-motion: reduce)': { animation: 'none' }
    }
  },
  variants: {
    borderRadius: {
      small: { borderRadius: radius.small },
      medium: { borderRadius: radius.medium },
      large: { borderRadius: radius.large },
      circular: { borderRadius: radius.circular }
    }
  },
  defaultVariants: { borderRadius: 'small' }
})

export type SkeletonVariants = NonNullable<RecipeVariants<typeof skeleton>>
