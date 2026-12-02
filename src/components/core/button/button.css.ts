import { componentStateStyles } from '@kobalte/vanilla-extract'
import { createVar, keyframes, style } from '@vanilla-extract/css'
import { type RecipeVariants, recipe } from '@vanilla-extract/recipes'
import { colors, shadow } from '#/styles/colors.css.ts'
import { duration, easing, label, radius, unit, zIndex } from '#/styles/tokens.css.ts'
import type { ColorRole } from '#/styles/types.ts'
import { focusRing, glyphSize } from '#/styles/utils.css.ts'

/**
 * Button styles: `variant` × `color` set the
 * colour variables, `size` sets spacing and type, and the flags (raised,
 * rounded, fullWidth, highlighted, iconOnly) adjust them.
 *
 * State follows Kobalte's data attributes, not props: `[data-disabled]` (set
 * by Kobalte, styled with `componentStateStyles`), `[data-pressed]` (a Kobalte
 * ToggleButton) and `[data-loading]` (set by Button). A loading button is disabled for Kobalte but keeps its colours.
 */

const { background, border, foreground, onBackground } = colors

const backgroundColor = createVar()
const highlightColor = createVar()
const textColor = createVar()
const borderColor = createVar()
const paddingBlock = createVar()
const paddingInline = createVar()
const lineHeight = createVar()
const gap = createVar()
const cornerRadius = createVar()
/** The glyph height of the current size; the Button's `Icon` reads it. */
export const iconSize = createVar()
const minSize = `calc(${lineHeight} + ${paddingBlock} * 2)`

const hover = '&:hover:not([data-disabled])'
const loading = '&[data-loading]'
const mix = (color: string, percent: number) => {
  return `color-mix(in srgb, ${color} ${percent}%, transparent)`
}

const buttonColors = [
  'neutral',
  'primary',
  'critical',
  'positive',
  'warning',
  'media',
  'inherit'
] as const

const variants = ['solid', 'outline', 'ghost'] as const

type Color = (typeof buttonColors)[number]
type Variant = (typeof variants)[number]

type Hue = ColorRole

const highlighted = (hue: Hue) =>
  hue === 'neutral' ? background.neutralHighlighted : background[`${hue}Highlighted`]
const highlightedFaded = (hue: Hue) =>
  hue === 'neutral' ? background.neutralHighlightedFaded : background[`${hue}HighlightedFaded`]

/** Colour variables for every variant × colour pair. */
function colorVars(variant: Variant, color: Color): Record<string, string> {
  if (color === 'media') {
    return variant === 'solid'
      ? {
          [backgroundColor]: colors.white,
          [highlightColor]: mix(colors.white, 88),
          [textColor]: colors.black
        }
      : {
          [backgroundColor]: variant === 'ghost' ? mix(colors.black, 28) : 'transparent',
          [highlightColor]: mix(colors.black, 12),
          [textColor]: colors.white
        }
  }
  if (color === 'inherit') {
    return {
      [backgroundColor]: variant === 'outline' ? background.elevationBase : 'transparent',
      [highlightColor]:
        variant === 'outline' ? background.neutralHighlightedFaded : mix('currentcolor', 8),
      [textColor]: 'currentcolor'
    }
  }
  if (variant === 'solid') {
    return {
      [backgroundColor]: background[color],
      [highlightColor]: highlighted(color),
      [textColor]: onBackground[color]
    }
  }
  if (variant === 'outline') {
    return {
      [backgroundColor]: background.elevationBase,
      [highlightColor]: background.neutralHighlightedFaded,
      [textColor]: foreground[color]
    }
  }
  return {
    [backgroundColor]: 'transparent',
    [highlightColor]: highlightedFaded(color),
    [textColor]: foreground[color]
  }
}

/**
 * The fill of a pressed (toggled on) button: one step stronger than its resting
 * look, so a Kobalte ToggleButton reads as on without a colour change of its own.
 */
function pressedFill(variant: Variant, color: Color) {
  if (color === 'media' || color === 'inherit')
    return colorVars(variant, color)[highlightColor] ?? 'transparent'
  if (variant === 'solid') return highlighted(color)
  return color === 'neutral' ? background.neutral : background[`${color}Faded`]
}

const sizes = {
  small: {
    type: label.xsmall,
    vars: {
      [paddingBlock]: unit.x1_5,
      [paddingInline]: unit.x2,
      [gap]: unit.x1,
      [cornerRadius]: radius.small,
      [iconSize]: `${glyphSize.small / 16}rem`,
      [lineHeight]: '1rem'
    }
  },
  medium: {
    type: label.small,
    vars: {
      [paddingBlock]: unit.x2,
      [paddingInline]: unit.x3,
      [gap]: unit.x2,
      [cornerRadius]: radius.medium,
      [iconSize]: `${glyphSize.medium / 16}rem`,
      [lineHeight]: '1.25rem'
    }
  },
  large: {
    type: label.medium,
    vars: {
      [paddingBlock]: unit.x3,
      [paddingInline]: unit.x4,
      [gap]: unit.x2,
      [cornerRadius]: radius.medium,
      [iconSize]: `${glyphSize.large / 16}rem`,
      [lineHeight]: '1.5rem'
    }
  },
  xlarge: {
    type: label.large,
    vars: {
      [paddingBlock]: unit.x4,
      [paddingInline]: unit.x5,
      [gap]: unit.x3,
      [cornerRadius]: radius.medium,
      [iconSize]: `${glyphSize.xlarge / 16}rem`,
      [lineHeight]: '1.5rem'
    }
  }
} as const

/** Outline and ghost buttons stay transparent when disabled. */
const transparentWhenDisabled = componentStateStyles({
  disabled: { vars: { [backgroundColor]: 'transparent', [highlightColor]: 'transparent' } }
})

export const button = recipe({
  base: [
    {
      position: 'relative',
      isolation: 'isolate',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap,
      boxSizing: 'border-box',
      minHeight: minSize,
      minWidth: minSize,
      paddingBlock,
      paddingInline,
      border: 'none',
      borderRadius: cornerRadius,
      outline: 'none',
      backgroundColor,
      color: textColor,
      textAlign: 'initial',
      textDecoration: 'none',
      userSelect: 'none',
      WebkitTapHighlightColor: 'transparent',
      cursor: 'pointer',
      transitionProperty: 'background-color, box-shadow, color, transform',
      transitionDuration: duration.fast,
      transitionTimingFunction: easing.standard,
      selectors: {
        '&:focus-visible': focusRing,
        '&:active:not([data-disabled])': { transform: 'scale(0.985) translateZ(0)' }
      },
      '@media': {
        '(hover: hover) and (pointer: fine)': {
          selectors: { [hover]: { backgroundColor: highlightColor } }
        }
      }
    },
    componentStateStyles({
      disabled: {
        cursor: 'not-allowed',
        vars: {
          [backgroundColor]: background.disabled,
          [highlightColor]: background.disabled,
          [textColor]: foreground.disabled,
          [borderColor]: border.disabled
        }
      }
    }),
    { selectors: { [loading]: { cursor: 'default' } } }
  ],

  variants: {
    variant: {
      solid: {},
      outline: [
        { boxShadow: `inset 0 0 0 1px ${borderColor}`, vars: { [borderColor]: border.neutral } },
        transparentWhenDisabled
      ],
      ghost: transparentWhenDisabled
    },
    color: Object.fromEntries(buttonColors.map((color) => [color, {}])) as Record<Color, object>,
    size: {
      small: [sizes.small.type, { vars: sizes.small.vars }],
      medium: [sizes.medium.type, { vars: sizes.medium.vars }],
      large: [sizes.large.type, { vars: sizes.large.vars }],
      xlarge: [sizes.xlarge.type, { vars: sizes.xlarge.vars }]
    },
    iconOnly: {
      true: { paddingInline: `calc(${paddingInline} - ${unit.x1} / 2)` }
    },
    rounded: {
      true: { borderRadius: radius.circular }
    },
    fullWidth: {
      true: { width: '100%', textAlign: 'center' }
    },
    highlighted: {
      true: { zIndex: zIndex.relative, backgroundColor: highlightColor }
    },
    raised: {
      true: {}
    }
  },

  compoundVariants: [
    ...variants.flatMap((variant) =>
      buttonColors.map((color) => ({
        variants: { variant, color },
        style: {
          vars: colorVars(variant, color),
          /** Loading is disabled for Kobalte but keeps the enabled colours. */
          selectors: {
            [loading]: { vars: colorVars(variant, color) },
            '&[data-pressed]:not([data-disabled])': {
              vars: {
                [backgroundColor]: pressedFill(variant, color),
                [highlightColor]: pressedFill(variant, color)
              }
            }
          }
        }
      }))
    ),
    /** Raised: shadow on solid and outline buttons, never on ghost or media. */
    ...(['solid', 'outline'] as const).flatMap((variant) =>
      buttonColors
        .filter((color) => color !== 'media')
        .map((color) => ({
          variants: { variant, color, raised: true as const },
          style: {
            boxShadow:
              variant === 'outline'
                ? `inset 0 0 0 1px ${borderColor}, ${shadow.raised}`
                : color === 'neutral'
                  ? shadow.raised
                  : shadow.raisedIntense,
            ...(variant === 'outline' && {
              vars: { [backgroundColor]: background.elevationRaised }
            })
          }
        }))
    )
  ],

  defaultVariants: {
    variant: 'solid',
    color: 'neutral',
    size: 'medium',
    iconOnly: false,
    rounded: false,
    fullWidth: false,
    highlighted: false,
    raised: false
  }
})

export type ButtonVariants = NonNullable<RecipeVariants<typeof button>>

/** Text and icons; hidden (but still sized) while loading. */
export const content = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap,
  selectors: { '[data-loading] > &': { visibility: 'hidden' } }
})

const spin = keyframes({ to: { transform: 'rotate(360deg)' } })

export const loader = style({
  position: 'absolute',
  inset: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '::before': {
    content: '""',
    width: iconSize,
    height: iconSize,
    borderRadius: radius.circular,
    border: '2px solid currentcolor',
    borderInlineEndColor: 'transparent',
    animation: `${spin} 0.8s linear infinite`
  },
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      '::before': { animationDuration: '2.4s' }
    }
  }
})
