import { componentStateStyles } from '@kobalte/vanilla-extract'
import { assignVars, createVar, styleVariants } from '@vanilla-extract/css'
import { type RecipeVariants, recipe } from '@vanilla-extract/recipes'
import { createSprinkles, defineProperties } from '@vanilla-extract/sprinkles'
import { colors, colorValues, shadow } from './colors.css.ts'
import { duration, easing, label, media, paragraph, radius, stroke, unit } from './tokens.css.ts'
import type { ColorMode, ControlSize } from './types.ts'

/**
 * Shared recipes and atoms: what more than one component uses. Add a recipe
 * here when a second component needs it, so controls stay consistent.
 */

/* Controls ---------------------------------------------------------------- */

/** Keyboard focus ring for links and controls. */
export const focusRing = {
  outline: `${stroke.focus} solid ${colors.border.primary}`,
  outlineOffset: stroke.focus
}

/**
 * Icon size in px per control size. Plain numbers, because an icon component
 * takes its size as a prop at runtime.
 */
export const glyphSize: Record<ControlSize, number> = {
  small: 14,
  medium: 16,
  large: 20,
  xlarge: 24
}

/**
 * The box of a form control: a text field, a select trigger, an OTP cell.
 * Height, padding, radius, and type follow Button's per size, so a control and
 * a button of one size are one height. Apply it to the element that draws the
 * box, either a focusable element or a wrapper around one.
 *
 * State comes from Kobalte's data attributes, on the element itself or on the
 * `[data-invalid]` and `[data-disabled]` form control root around it, which is
 * where Kobalte sets them for a box that wraps an input. Keyboard focus is
 * `:focus-visible` (Kobalte sets no `data-focus-visible`), on the element or on
 * a descendant.
 */

const controlBackground = createVar()
const controlBorder = createVar()
const controlPaddingInline = createVar()
const controlLineHeight = createVar()
const controlPaddingBlock = createVar()
const controlGap = createVar()
const controlRadius = createVar()

const invalidControl = {
  vars: { [controlBorder]: colors.border.critical },
  boxShadow: `inset 0 0 0 ${stroke.focus} ${colors.border.critical}`
}

const disabledControl = {
  cursor: 'not-allowed',
  boxShadow: 'none',
  color: colors.foreground.disabled,
  vars: {
    [controlBackground]: colors.background.disabledFaded,
    [controlBorder]: colors.border.disabled
  }
}

export const control = recipe({
  base: [
    {
      display: 'flex',
      alignItems: 'center',
      gap: controlGap,
      boxSizing: 'border-box',
      minHeight: `calc(${controlLineHeight} + ${controlPaddingBlock} * 2)`,
      paddingInline: controlPaddingInline,
      border: `${stroke.thin} solid ${controlBorder}`,
      borderRadius: controlRadius,
      backgroundColor: controlBackground,
      color: colors.foreground.neutral,
      transitionProperty: 'background-color, border-color, box-shadow',
      transitionDuration: duration.fast,
      transitionTimingFunction: easing.standard,
      selectors: {
        '&:focus-visible': focusRing,
        '&:has(:focus-visible)': focusRing,
        '[data-invalid] &': invalidControl,
        '[data-disabled] &': disabledControl
      }
    },
    componentStateStyles({ invalid: invalidControl, disabled: disabledControl })
  ],
  variants: {
    size: {
      small: [
        paragraph.xsmall,
        {
          vars: {
            [controlLineHeight]: '1rem',
            [controlPaddingBlock]: unit.x1_5,
            [controlPaddingInline]: unit.x2,
            [controlGap]: unit.x1,
            [controlRadius]: radius.small
          }
        }
      ],
      medium: [
        paragraph.small,
        {
          vars: {
            [controlLineHeight]: '1.25rem',
            [controlPaddingBlock]: unit.x2,
            [controlPaddingInline]: unit.x3,
            [controlGap]: unit.x2,
            [controlRadius]: radius.medium
          }
        }
      ],
      large: [
        paragraph.medium,
        {
          vars: {
            [controlLineHeight]: '1.5rem',
            [controlPaddingBlock]: unit.x3,
            [controlPaddingInline]: unit.x4,
            [controlGap]: unit.x2,
            [controlRadius]: radius.medium
          }
        }
      ],
      xlarge: [
        paragraph.medium,
        {
          vars: {
            [controlLineHeight]: '1.5rem',
            [controlPaddingBlock]: unit.x4,
            [controlPaddingInline]: unit.x5,
            [controlGap]: unit.x3,
            [controlRadius]: radius.medium
          }
        }
      ]
    },
    variant: {
      outline: {
        boxShadow: shadow.outline,
        vars: {
          [controlBackground]: colors.background.elevationBase,
          [controlBorder]: colors.border.neutral
        }
      },
      faded: {
        vars: {
          [controlBackground]: colors.background.neutralFaded,
          [controlBorder]: 'transparent'
        }
      },
      /** No box at all: the control sits inside a surface that supplies it. */
      headless: {
        vars: { [controlBackground]: 'transparent', [controlBorder]: 'transparent' },
        selectors: {
          '&, &[data-invalid], [data-invalid] &, &:focus-visible, &:has(:focus-visible)': {
            boxShadow: 'none',
            outline: 'none'
          }
        }
      }
    }
  },
  defaultVariants: { size: 'medium', variant: 'outline' }
})

export type ControlVariants = NonNullable<RecipeVariants<typeof control>>

/**
 * The label, description, and error message around a form control, for
 * Kobalte's form-control parts (`Label`, `Description`, `ErrorMessage`) on a
 * text field, checkbox, radio group, switch, slider, or select. Each part has a
 * `medium` and a `large` class (`field.label.large`). `field.root` carries the
 * gap, so apply it to the Kobalte `Root`.
 */

const fieldGap = createVar()

const fieldDescription = styleVariants(
  { medium: paragraph.xsmall, large: paragraph.small },
  (type) => [
    type,
    {
      display: 'block',
      marginBlockStart: fieldGap,
      color: colors.foreground.neutralFaded,
      /** Help text carries meaning when the control is off, so it stays readable. */
      selectors: { '&[data-disabled]': { color: colors.foreground.neutralFaded } }
    }
  ]
)

export const field = {
  root: styleVariants({
    medium: { vars: { [fieldGap]: unit.x1 } },
    large: { vars: { [fieldGap]: unit.x1_5 } }
  }),
  label: styleVariants({ medium: label.small, large: label.medium }, (type) => [
    type,
    {
      display: 'block',
      marginBlockEnd: fieldGap,
      color: colors.foreground.neutral,
      selectors: {
        '&[data-disabled]': { color: colors.foreground.disabled },
        '&[data-required]::after': {
          content: '"*" / ""',
          marginInlineStart: unit.x0_5,
          color: colors.foreground.critical
        }
      }
    }
  ]),
  description: fieldDescription,
  /** An error message that follows the description sits flush against it. */
  errorMessage: styleVariants(
    { medium: paragraph.xsmall, large: paragraph.small },
    (type, size) => [
      type,
      {
        display: 'block',
        marginBlockStart: fieldGap,
        color: colors.foreground.critical,
        selectors: { [`${fieldDescription[size]} + &`]: { marginBlockStart: 0 } }
      }
    ]
  )
}

/**
 * A raised or overlay panel: the background, border, shadow, and radius shared
 * by card, popover, dialog, drawer, toast, select and menu lists, and tooltip.
 * `elevation` picks the background and shadow; `inverted` draws the panel in the
 * other colour mode, as a tooltip or a slider value label does.
 *
 * Dark tokens are assigned only to `:root`, so a subtree cannot flip by
 * attribute. An inverted surface re-assigns the colour variables itself, from the
 * mode opposite to the page's: dark values by default, light values when the page
 * is dark by `data-theme` or by the OS preference (no `data-theme`). The shadow
 * keeps the page mode's value.
 */

const invert = (mode: ColorMode) => assignVars(colors, colorValues[mode])

export const surface = recipe({
  base: {
    boxSizing: 'border-box',
    border: `${stroke.thin} solid ${colors.border.neutralFaded}`,
    color: colors.foreground.neutral
  },
  variants: {
    elevation: {
      base: { backgroundColor: colors.background.elevationBase, boxShadow: shadow.outline },
      raised: { backgroundColor: colors.background.elevationRaised, boxShadow: shadow.raised },
      overlay: { backgroundColor: colors.background.elevationOverlay, boxShadow: shadow.overlay }
    },
    rounded: {
      small: { borderRadius: radius.small },
      medium: { borderRadius: radius.medium },
      large: { borderRadius: radius.large }
    },
    inverted: {
      true: {
        boxShadow: shadow.overlayIntense,
        vars: invert('dark'),
        selectors: { ':root[data-theme="dark"] &': { vars: invert('light') } },
        '@media': {
          '(prefers-color-scheme: dark)': {
            selectors: { ':root:not([data-theme]) &': { vars: invert('light') } }
          }
        }
      },
      false: {}
    }
  },
  defaultVariants: { elevation: 'overlay', rounded: 'medium', inverted: false }
})

export type SurfaceVariants = NonNullable<RecipeVariants<typeof surface>>

/**
 * One row of a menu or a listbox, for dropdown menu, context menu, select, and
 * combobox items. State comes from Kobalte's data attributes: `[data-highlighted]`
 * (pointer or keyboard), `[data-selected]` (the chosen option, filled), `[data-checked]`
 * (a checked checkbox or radio row: the indicator shows it, the row keeps no fill, so
 * several checked rows do not all look highlighted), and `[data-disabled]`. `color`
 * sets how highlight and selection read:
 * `critical` tints a highlighted row's text on `criticalFaded` (a red wash, so the
 * row reads as destructive; the critical foreground is above 4.5:1 on it and on
 * the neutral highlight), `primary` tints a selected row.
 */

const itemBackground = createVar()
const itemHighlightBackground = createVar()
const itemHighlightColor = createVar()
const itemSelectedBackground = createVar()
const itemSelectedColor = createVar()
const itemPaddingBlock = createVar()
const itemPaddingInline = createVar()
const itemRadius = createVar()

export const menuItem = recipe({
  base: [
    {
      display: 'flex',
      alignItems: 'center',
      gap: unit.x2,
      boxSizing: 'border-box',
      paddingBlock: itemPaddingBlock,
      paddingInline: itemPaddingInline,
      borderRadius: itemRadius,
      backgroundColor: itemBackground,
      color: colors.foreground.neutral,
      outline: 'none',
      cursor: 'pointer',
      userSelect: 'none',
      transitionProperty: 'background-color, color',
      transitionDuration: duration.rapid,
      transitionTimingFunction: easing.standard,
      vars: { [itemBackground]: 'transparent' }
    },
    componentStateStyles({
      highlighted: {
        vars: { [itemBackground]: itemHighlightBackground },
        color: itemHighlightColor
      },
      selected: {
        backgroundColor: itemSelectedBackground,
        color: itemSelectedColor,
        cursor: 'default'
      },
      checked: { color: itemSelectedColor, cursor: 'default' },
      disabled: {
        cursor: 'not-allowed',
        color: colors.foreground.disabled,
        vars: { [itemBackground]: 'transparent' }
      }
    })
  ],
  variants: {
    size: {
      small: [
        label.xsmall,
        {
          vars: {
            [itemPaddingBlock]: unit.x1_5,
            [itemPaddingInline]: unit.x2,
            [itemRadius]: radius.small
          }
        }
      ],
      medium: [
        label.small,
        {
          vars: {
            [itemPaddingBlock]: unit.x2,
            [itemPaddingInline]: `calc(${unit.x2} + ${unit.x0_5})`,
            [itemRadius]: radius.medium
          }
        }
      ],
      large: [
        label.medium,
        {
          vars: {
            [itemPaddingBlock]: unit.x3,
            [itemPaddingInline]: unit.x3,
            [itemRadius]: radius.medium
          }
        }
      ]
    },
    color: {
      neutral: {
        vars: {
          [itemHighlightBackground]: colors.background.neutralHighlightedFaded,
          [itemHighlightColor]: colors.foreground.neutral,
          [itemSelectedBackground]: colors.background.neutralHighlightedFaded,
          [itemSelectedColor]: colors.foreground.neutral
        }
      },
      critical: {
        vars: {
          [itemHighlightBackground]: colors.background.criticalFaded,
          [itemHighlightColor]: colors.foreground.critical,
          [itemSelectedBackground]: colors.background.neutralHighlightedFaded,
          [itemSelectedColor]: colors.foreground.critical
        }
      },
      primary: {
        vars: {
          [itemHighlightBackground]: colors.background.neutralHighlightedFaded,
          [itemHighlightColor]: colors.foreground.neutral,
          [itemSelectedBackground]: colors.background.primaryHighlightedFaded,
          [itemSelectedColor]: colors.foreground.primary
        }
      }
    }
  },
  defaultVariants: { size: 'medium', color: 'neutral' }
})

export type MenuItemVariants = NonNullable<RecipeVariants<typeof menuItem>>

/* Layout atoms ------------------------------------------------------------ */

/**
 * Layout atoms behind the `View` component's layout props. Values are
 * token keys: units are `x4`, colours are `neutralFaded`, `elevationBase`.
 * Prefer `<View>` over calling `sprinkles()` directly, and keep them on layout
 * elements rather than on the root of another component.
 */

/** Units plus zero. */
const space = { x0: '0', ...unit }

const layout = defineProperties({
  conditions: {
    small: {},
    medium: { '@media': media.medium },
    large: { '@media': media.large },
    xlarge: { '@media': media.xlarge }
  },
  defaultCondition: 'small',
  responsiveArray: ['small', 'medium', 'large', 'xlarge'],
  properties: {
    display: ['none', 'block', 'flex'],
    flexDirection: ['row', 'column', 'row-reverse', 'column-reverse'],
    flexWrap: ['nowrap', 'wrap'],
    alignItems: ['start', 'center', 'end', 'stretch', 'baseline'],
    justifyContent: ['start', 'center', 'end', 'space-between'],
    textAlign: ['start', 'center', 'end'],
    gap: space,
    paddingTop: space,
    paddingBottom: space,
    paddingInlineStart: space,
    paddingInlineEnd: space,
    borderRadius: radius
  },
  shorthands: {
    padding: ['paddingTop', 'paddingBottom', 'paddingInlineStart', 'paddingInlineEnd'],
    paddingBlock: ['paddingTop', 'paddingBottom'],
    paddingInline: ['paddingInlineStart', 'paddingInlineEnd']
  }
})

const { background, border, foreground, onBackground, brand, white, black } = colors

/** Fills; solid ones also set their on-background text colour. */
const fills = { ...background, brand, white, black }
const onFill: Partial<Record<string, string>> = onBackground
const backgroundColor = Object.fromEntries(
  Object.entries(fills).map(([key, value]) => [key, { backgroundColor: value, color: onFill[key] }])
) as Record<keyof typeof fills, { backgroundColor: string; color?: string }>

/** A border colour token also draws a 1px solid border on all sides. */
const borderColor = Object.fromEntries(
  Object.entries(border).map(([key, value]) => [
    key,
    { borderColor: value, borderWidth: stroke.thin, borderStyle: 'solid' }
  ])
) as Record<keyof typeof border, { borderColor: string; borderWidth: string; borderStyle: 'solid' }>

const appearance = defineProperties({
  properties: {
    backgroundColor,
    borderColor,
    color: foreground,
    boxShadow: shadow
  }
})

export const sprinkles = createSprinkles(layout, appearance)
export type Sprinkles = Parameters<typeof sprinkles>[0]
