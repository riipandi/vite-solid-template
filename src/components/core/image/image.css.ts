import { style } from '@vanilla-extract/css'
import { type RecipeVariants, recipe } from '@vanilla-extract/recipes'
import { colors } from '#/styles/colors.css.ts'
import { fontWeight, radius, stroke } from '#/styles/tokens.css.ts'
import type { ColorRole } from '#/styles/types.ts'

/**
 * Image and Avatar styles. An Image is an `<img>` that keeps its box, with a
 * fallback panel when it fails; an Avatar draws an image, initials, or a
 * glyph in a round or squared box.
 */

const radii = {
  small: { borderRadius: radius.small },
  medium: { borderRadius: radius.medium },
  large: { borderRadius: radius.large },
  circular: { borderRadius: radius.circular }
}

export const image = recipe({
  base: { display: 'block', maxWidth: '100%' },
  variants: {
    borderRadius: radii,
    /** How the picture fills its box: `cover` crops it, `contain` shows all of it. */
    displayMode: {
      cover: { objectFit: 'cover' },
      contain: { objectFit: 'scale-down' }
    }
  },
  defaultVariants: { displayMode: 'cover' }
})

export type ImageVariants = NonNullable<RecipeVariants<typeof image>>

/** Shown in place of a picture that failed to load or was not given. */
export const fallback = recipe({
  base: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: '100%',
    backgroundColor: colors.background.neutralFaded,
    color: colors.foreground.neutralFaded
  },
  variants: { borderRadius: radii }
})

const hues: ColorRole[] = ['neutral', 'primary', 'critical', 'warning', 'positive']

export const avatar = recipe({
  base: {
    position: 'relative',
    display: 'inline-flex',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    aspectRatio: '1',
    lineHeight: '100%',
    fontWeight: fontWeight.bold,
    /** A hairline edge keeps a photo readable on a similar background. */
    selectors: {
      '&[data-loaded]::after': {
        content: '""',
        position: 'absolute',
        inset: 0,
        borderRadius: 'inherit',
        border: `${stroke.thin} solid ${colors.border.neutralFaded}`,
        pointerEvents: 'none'
      }
    }
  },
  variants: {
    variant: { solid: {}, faded: {} },
    color: Object.fromEntries(hues.map((hue) => [hue, {}])) as Record<ColorRole, object>,
    shape: radii
  },
  compoundVariants: hues.flatMap((hue) => [
    {
      variants: { variant: 'solid' as const, color: hue },
      style: { backgroundColor: colors.background[hue], color: colors.onBackground[hue] }
    },
    {
      variants: { variant: 'faded' as const, color: hue },
      style: {
        backgroundColor: colors.background[`${hue}Faded` as const],
        color: colors.foreground[hue],
        boxShadow: `inset 0 0 0 ${stroke.thin} ${colors.border[`${hue}Faded` as const]}`
      }
    }
  ]),
  defaultVariants: { variant: 'solid', color: 'neutral', shape: 'circular' }
})

export type AvatarVariants = NonNullable<RecipeVariants<typeof avatar>>

export const avatarImage = style({ width: '100%', height: '100%', objectFit: 'cover' })

/** Initials or a glyph, centred in the box and over the colour. */
export const avatarFallback = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '100%'
})
