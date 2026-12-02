import { componentStateStyles } from '@kobalte/vanilla-extract'
import { createVar, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors } from '#/styles/colors.css.ts'
import { duration, easing, label, radius, unit } from '#/styles/tokens.css.ts'
import { focusRing, surface } from '#/styles/utils.css.ts'

/**
 * Slider styles. The root is a two-column grid: the label and the value label
 * share the first row, and the track, description, and error message span both.
 * Kobalte places the thumbs and the fill with inline offsets along the track;
 * the thumbs are centred on their value, so the track is inset by half a thumb to
 * keep them inside the control. State comes from Kobalte's data attributes.
 */

const { background, foreground } = colors

const thumbSize = createVar()
const trackSize = createVar()

export const root = recipe({
  base: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) auto',
    alignItems: 'baseline',
    userSelect: 'none',
    touchAction: 'none',
    WebkitTapHighlightColor: 'transparent'
  },
  variants: {
    size: {
      small: { vars: { [thumbSize]: unit.x3, [trackSize]: unit.x1 } },
      medium: { vars: { [thumbSize]: unit.x4, [trackSize]: unit.x1 } },
      large: { vars: { [thumbSize]: unit.x5, [trackSize]: unit.x1_5 } }
    }
  },
  defaultVariants: { size: 'medium' }
})

/** The value label shares the label's row, at the end. */
export const valueLabel = style({
  gridColumn: 2,
  gridRow: 1,
  textAlign: 'end',
  color: foreground.neutralFaded,
  fontVariantNumeric: 'tabular-nums',
  /** The current value is information, so it stays readable when the slider is off. */
  selectors: { '&[data-disabled]': { color: foreground.neutralFaded } }
})

/** The label sits in the first row's first cell. */
export const labelCell = style({ gridColumn: 1, gridRow: 1 })

/** The description and the error message take a full row. */
export const fullRow = style({ gridColumn: '1 / -1' })

export const track = style([
  {
    gridColumn: '1 / -1',
    position: 'relative',
    height: trackSize,
    marginBlock: `calc((${thumbSize} - ${trackSize}) / 2)`,
    marginInline: `calc(${thumbSize} / 2)`,
    borderRadius: radius.small,
    backgroundColor: background.neutral,
    cursor: 'pointer',
    selectors: {
      /** The bar is thin, so a taller invisible area takes the pointer. */
      '&::before': {
        content: '""',
        position: 'absolute',
        insetBlock: `calc((${thumbSize} - ${trackSize}) / -2)`,
        insetInline: `calc(${thumbSize} / -2)`
      }
    }
  },
  componentStateStyles({
    disabled: { cursor: 'not-allowed', backgroundColor: background.disabled }
  })
])

export const fill = style([
  {
    position: 'absolute',
    insetBlock: 0,
    borderRadius: radius.small,
    backgroundColor: background.primary
  },
  componentStateStyles({ disabled: { backgroundColor: foreground.disabled } })
])

export const thumb = style([
  {
    position: 'absolute',
    top: `calc((${trackSize} - ${thumbSize}) / 2)`,
    width: thumbSize,
    height: thumbSize,
    borderRadius: radius.circular,
    backgroundColor: background.primary,
    boxShadow: `0 0 0 ${unit.x0_5} ${background.elevationBase}`,
    cursor: 'grab',
    outline: 'none',
    transitionProperty: 'box-shadow',
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.standard,
    selectors: {
      '&:focus-visible': focusRing,
      '&:active': { cursor: 'grabbing' }
    }
  },
  componentStateStyles({
    disabled: {
      cursor: 'not-allowed',
      backgroundColor: foreground.disabled
    }
  })
])

/** The value label above a thumb: an inverted panel, shown on hover, press, and keyboard focus. */
export const tooltip = style([
  surface({ inverted: true, rounded: 'small' }),
  label.xsmall,
  {
    position: 'absolute',
    insetInlineStart: '50%',
    bottom: '100%',
    boxSizing: 'content-box',
    minWidth: '1rem',
    paddingBlock: unit.x0_5,
    paddingInline: unit.x1,
    textAlign: 'center',
    whiteSpace: 'nowrap',
    fontVariantNumeric: 'tabular-nums',
    pointerEvents: 'none',
    opacity: 0,
    transform: `translate(-50%, 0)`,
    transitionProperty: 'opacity, transform',
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.standard,
    selectors: {
      [`${thumb}:hover &, ${thumb}:active &, ${thumb}:focus-visible &`]: {
        opacity: 1,
        transform: `translate(-50%, calc(${unit.x1} * -1.5))`
      }
    }
  }
])
