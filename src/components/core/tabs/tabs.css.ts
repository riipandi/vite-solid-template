import { componentStateStyles } from '@kobalte/vanilla-extract'
import { createVar, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { colors, shadow } from '#/styles/colors.css.ts'
import { duration, easing, label, radius, stroke, unit, zIndex } from '#/styles/tokens.css.ts'
import { focusRing } from '#/styles/utils.css.ts'

/**
 * Tabs styles. The list is a row or a column of triggers with Kobalte's
 * indicator behind them: it slides to the selected trigger (Kobalte sets its
 * transform and its width or height) and is drawn per variant, an underline
 * (`bordered`, `borderless`) or a filled block (`pills`, `pills-raised`). Size
 * sets the trigger's padding, radius, and type; the trigger text stays neutral
 * and the indicator shows the selection.
 *
 * A row wider than its container scrolls sideways under a thin scrollbar, so a
 * mouse without a wheel can reach every tab; the triggers are also focusable and
 * the roving arrow keys scroll the focused one into view. A phone draws the bar
 * as an overlay, so it shifts nothing there. The indicator is
 * positioned in the scrolled content, so it follows its trigger. The bordered
 * baseline is an inset shadow because a pseudo-element would scroll away, and
 * the focus ring sits inside the trigger because the scroll box clips outside it.
 */

const { background, border, foreground } = colors

const gap = createVar()
const paddingBlock = createVar()
const paddingInline = createVar()
const cornerRadius = createVar()

/** The row's trigger ring and the padding that keeps it clear of the text. */
const ringInset = `calc(${stroke.focus} * 2)`

export const list = recipe({
  base: {
    position: 'relative',
    isolation: 'isolate',
    boxSizing: 'border-box',
    maxWidth: '100%',
    gap,
    vars: { [gap]: unit.x5 }
  },
  variants: {
    variant: {
      bordered: {},
      borderless: {},
      pills: { vars: { [gap]: unit.x1 } },
      'pills-raised': {
        vars: { [gap]: unit.x1 },
        borderRadius: radius.medium,
        backgroundColor: background.neutralFaded
      }
    },
    direction: {
      row: {
        display: 'inline-flex',
        flexWrap: 'nowrap',
        alignItems: 'center',
        verticalAlign: 'top',
        overflowX: 'auto',
        scrollbarWidth: 'thin',
        scrollbarColor: `${colors.border.neutral} transparent`
      },
      column: { display: 'flex', flexDirection: 'column', vars: { [gap]: unit.x1 } }
    },
    itemWidth: { equal: { display: 'flex', width: '100%' }, auto: {} }
  },
  compoundVariants: [
    {
      variants: { variant: 'bordered', direction: 'row' },
      style: { boxShadow: `inset 0 -${stroke.thin} 0 0 ${border.neutralFaded}` }
    },
    ...(['bordered', 'borderless'] as const).map((variant) => ({
      variants: { variant, direction: 'row' as const },
      style: { vars: { [gap]: `calc(${unit.x5} - ${ringInset} * 2)` } }
    })),
    {
      variants: { variant: 'bordered', direction: 'column' },
      style: {
        '::after': {
          content: '""',
          position: 'absolute',
          insetInlineEnd: 0,
          insetBlock: 0,
          width: stroke.thin,
          backgroundColor: border.neutralFaded
        }
      }
    }
  ],
  defaultVariants: { variant: 'bordered', direction: 'row', itemWidth: 'auto' }
})

export const trigger = recipe({
  base: [
    {
      position: 'relative',
      zIndex: zIndex.relative,
      display: 'block',
      flexShrink: 0,
      boxSizing: 'border-box',
      paddingBlock,
      paddingInline,
      border: 'none',
      borderRadius: cornerRadius,
      background: 'none',
      color: foreground.neutral,
      font: 'inherit',
      textAlign: 'center',
      cursor: 'pointer',
      WebkitTapHighlightColor: 'transparent',
      selectors: { '&:focus-visible': focusRing }
    },
    componentStateStyles({
      disabled: { color: foreground.disabled, cursor: 'not-allowed' }
    })
  ],
  variants: {
    size: {
      small: [
        label.xsmall,
        {
          vars: {
            [paddingBlock]: unit.x1_5,
            [paddingInline]: unit.x2,
            [cornerRadius]: radius.small
          }
        }
      ],
      medium: [
        label.small,
        {
          vars: {
            [paddingBlock]: unit.x2,
            [paddingInline]: unit.x3,
            [cornerRadius]: radius.medium
          }
        }
      ],
      large: [
        label.medium,
        {
          vars: {
            [paddingBlock]: unit.x3,
            [paddingInline]: unit.x4,
            [cornerRadius]: radius.medium
          }
        }
      ]
    },
    variant: { bordered: {}, borderless: {}, pills: {}, 'pills-raised': {} },
    direction: {
      row: { selectors: { '&:focus-visible': { outlineOffset: `calc(${stroke.focus} * -1)` } } },
      column: { textAlign: 'start' }
    },
    itemWidth: { equal: { flexGrow: 1, flexBasis: 0, minWidth: 0 }, auto: {} }
  },
  compoundVariants: [
    ...(['bordered', 'borderless'] as const).map((variant) => ({
      variants: { variant, direction: 'row' as const },
      style: { paddingInline: ringInset, marginBlockEnd: unit.x1 }
    })),
    {
      variants: { variant: 'bordered', direction: 'column' },
      style: { paddingInline: unit.x3, marginInlineEnd: unit.x1 }
    },
    {
      variants: { variant: 'borderless', direction: 'column' },
      style: { paddingInline: unit.x3, marginInlineEnd: unit.x1 }
    },
    { variants: { variant: 'pills-raised', direction: 'column' }, style: { width: '100%' } }
  ],
  defaultVariants: { size: 'medium', variant: 'bordered', direction: 'row', itemWidth: 'auto' }
})

/** The selection marker behind the triggers. */
export const indicator = recipe({
  base: {
    position: 'absolute',
    insetBlockStart: 0,
    insetInlineStart: 0,
    pointerEvents: 'none',
    transitionProperty: 'transform, width, height',
    transitionDuration: duration.medium,
    transitionTimingFunction: easing.standard,
    '@media': { '(prefers-reduced-motion: reduce)': { transitionDuration: '0s' } }
  },
  variants: {
    variant: {
      bordered: { backgroundColor: border.primary },
      borderless: { backgroundColor: border.primary },
      pills: {
        borderRadius: radius.medium,
        backgroundColor: `color-mix(in srgb, ${background.neutral} 60%, transparent)`
      },
      'pills-raised': {
        boxSizing: 'border-box',
        borderRadius: radius.medium,
        border: `${stroke.thin} solid ${border.neutralFaded}`,
        backgroundColor: background.elevationRaised,
        boxShadow: shadow.raised
      }
    },
    direction: { row: {}, column: {} }
  },
  compoundVariants: [
    ...(['bordered', 'borderless'] as const).flatMap((variant) => [
      {
        variants: { variant, direction: 'row' as const },
        style: { insetBlockStart: 'auto', insetBlockEnd: 0, height: unit.x0_5 }
      },
      {
        variants: { variant, direction: 'column' as const },
        style: { insetInlineStart: 'auto', insetInlineEnd: 0, width: unit.x0_5 }
      }
    ]),
    ...(['pills', 'pills-raised'] as const).flatMap((variant) => [
      { variants: { variant, direction: 'row' as const }, style: { height: '100%' } },
      { variants: { variant, direction: 'column' as const }, style: { width: '100%' } }
    ])
  ],
  defaultVariants: { variant: 'bordered', direction: 'row' }
})

export const panel = style({
  selectors: { '&:focus-visible': focusRing },
  outline: 'none'
})
