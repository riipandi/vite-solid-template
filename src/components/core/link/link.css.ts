import { componentStateStyles } from '@kobalte/vanilla-extract'
import { type RecipeVariants, recipe } from '@vanilla-extract/recipes'
import { colors } from '#/styles/colors.css.ts'
import { duration, easing, radius, unit } from '#/styles/tokens.css.ts'
import { focusRing } from '#/styles/utils.css.ts'

/**
 * Link styles: `variant` picks an underlined or a plain link and `color` the
 * text colour. A disabled link (Kobalte's `[data-disabled]`) loses its
 * underline and takes the disabled colour.
 */

const hover = '&:hover:not([data-disabled])'

export const link = recipe({
  base: [
    {
      display: 'inline',
      textUnderlineOffset: `calc(${unit.x1} / 2)`,
      borderRadius: radius.small,
      cursor: 'pointer',
      selectors: { '&:focus-visible': focusRing }
    },
    componentStateStyles({
      disabled: {
        textDecoration: 'none',
        opacity: 1,
        color: colors.foreground.disabled,
        cursor: 'not-allowed'
      }
    })
  ],
  variants: {
    variant: {
      underline: {
        textDecoration: 'underline',
        textDecorationColor: 'currentcolor',
        transition: `text-decoration-color ${duration.fast} ${easing.standard}`,
        '@media': {
          '(hover: hover) and (pointer: fine)': {
            selectors: { [hover]: { textDecorationColor: 'transparent' } }
          }
        }
      },
      plain: {
        opacity: 1,
        transition: `opacity ${duration.fast} ${easing.standard}`,
        '@media': {
          '(hover: hover) and (pointer: fine)': { selectors: { [hover]: { opacity: 0.8 } } }
        }
      }
    },
    color: {
      primary: { color: colors.foreground.primary },
      critical: { color: colors.foreground.critical },
      positive: { color: colors.foreground.positive },
      warning: { color: colors.foreground.warning },
      inherit: { color: 'inherit' }
    },
    withIcon: {
      true: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: `round(down, calc(1em / 2.5), ${unit.x1})`
      }
    }
  },
  defaultVariants: { variant: 'underline', color: 'primary' }
})

export type LinkVariants = NonNullable<RecipeVariants<typeof link>>
