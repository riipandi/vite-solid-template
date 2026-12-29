import { createVar, keyframes, style } from '@vanilla-extract/css'
import { type RecipeVariants, recipe } from '@vanilla-extract/recipes'
import { colors, shadow } from '#/styles/colors.css.ts'
import {
  duration,
  easing,
  fontWeight,
  label,
  paragraph,
  radius,
  stroke,
  unit,
  zIndex
} from '#/styles/tokens.css.ts'
import type { ColorRole } from '#/styles/types.ts'
import { focusRing } from '#/styles/utils.css.ts'

/**
 * Toast styles. The region is a fixed column at one of six places of the window;
 * its list stacks the toasts, newest nearest the edge. A neutral toast is an
 * overlay panel; the other colours are a solid fill with the matching
 * on-background text. A toast slides in from the region's edge and slides back
 * out on close; a swipe toward the window edge drags it along. Reduced motion
 * removes both slides. The
 * region sits one layer above the dialog's, so a toast fired from a dialog is
 * not covered by its backdrop.
 */

const shift = createVar()
const descriptionColor = createVar()

const enter = keyframes({
  from: { opacity: 0, transform: `translateY(${shift})` },
  to: { opacity: 1, transform: 'translateY(0)' }
})

const exit = keyframes({
  from: { opacity: 1, transform: 'translateY(0)' },
  to: { opacity: 0, transform: `translateY(${shift})` }
})

export const region = recipe({
  base: {
    position: 'fixed',
    zIndex: `calc(${zIndex.fixed} + 1)`,
    boxSizing: 'border-box',
    width: `min(100%, calc(${unit.x1} * 80 + ${unit.x8}))`,
    padding: unit.x4,
    isolation: 'isolate',
    outline: 'none',
    flexDirection: 'column'
  },
  variants: {
    position: {
      top: {
        top: 0,
        insetInline: 0,
        marginInline: 'auto',
        flexDirection: 'column-reverse',
        vars: { [shift]: `calc(${unit.x2} * -1)` }
      },
      'top-start': {
        top: 0,
        insetInlineStart: 0,
        flexDirection: 'column-reverse',
        vars: { [shift]: `calc(${unit.x2} * -1)` }
      },
      'top-end': {
        top: 0,
        insetInlineEnd: 0,
        flexDirection: 'column-reverse',
        vars: { [shift]: `calc(${unit.x2} * -1)` }
      },
      bottom: { bottom: 0, insetInline: 0, marginInline: 'auto', vars: { [shift]: unit.x2 } },
      'bottom-start': { bottom: 0, insetInlineStart: 0, vars: { [shift]: unit.x2 } },
      'bottom-end': { bottom: 0, insetInlineEnd: 0, vars: { [shift]: unit.x2 } }
    }
  },
  defaultVariants: { position: 'bottom-end' }
})

/** The stacking direction comes from the region: column, or column-reverse at the top so the newest sits at the edge. */
export const list = style({
  display: 'flex',
  flexDirection: 'inherit',
  gap: unit.x2,
  margin: 0,
  padding: 0,
  listStyle: 'none',
  outline: 'none'
})

const hues: ColorRole[] = ['neutral', 'primary', 'critical', 'warning', 'positive']

export const toast = recipe({
  base: [
    paragraph.small,
    {
      display: 'flex',
      alignItems: 'start',
      gap: unit.x3,
      boxSizing: 'border-box',
      padding: unit.x4,
      border: `${stroke.thin} solid transparent`,
      borderRadius: radius.medium,
      boxShadow: shadow.overlayIntense,
      outline: 'none',
      userSelect: 'none',
      selectors: {
        '&:focus-visible': focusRing,
        '&[data-opened]': { animation: `${enter} ${duration.medium} ${easing.decelerate}` },
        '&[data-closed]': { animation: `${exit} ${duration.medium} ${easing.accelerate}` },
        '&[data-swipe="move"]': { transform: 'translateX(var(--kb-toast-swipe-move-x))' },
        '&[data-swipe="cancel"]': {
          transform: 'translateX(0)',
          transition: `transform ${duration.fast} ${easing.standard}`
        }
      },
      '@media': {
        '(prefers-reduced-motion: reduce)': {
          selectors: {
            '&[data-opened]': { animation: 'none' },
            '&[data-closed]': { animation: 'none' }
          }
        }
      }
    }
  ],
  variants: {
    color: Object.fromEntries(
      hues.map((hue) => [
        hue,
        hue === 'neutral'
          ? {
              backgroundColor: colors.background.elevationOverlay,
              borderColor: colors.border.neutralFaded,
              color: colors.foreground.neutral,
              vars: { [descriptionColor]: colors.foreground.neutralFaded }
            }
          : {
              backgroundColor: colors.background[hue],
              color: colors.onBackground[hue],
              vars: { [descriptionColor]: 'inherit' }
            }
      ])
    ) as Record<ColorRole, object>
  },
  defaultVariants: { color: 'neutral' }
})

export type ToastVariants = NonNullable<RecipeVariants<typeof toast>>

/** As tall as one line of text, so the glyph centres on the first line. */
export const icon = style({
  display: 'flex',
  alignItems: 'center',
  flexShrink: 0,
  height: '1.25rem'
})

export const body = style({
  display: 'flex',
  flexDirection: 'column',
  flexGrow: 1,
  gap: unit.x0_5,
  minWidth: 0,
  overflowWrap: 'anywhere'
})

export const title = style([label.small, { fontWeight: fontWeight.semibold }])

/** Under a title the description recedes, on a neutral toast only: the others keep the full on-background contrast. */
export const description = style({ selectors: { [`${title} + &`]: { color: descriptionColor } } })

export const actions = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: unit.x2,
  marginBlockStart: unit.x2
})
