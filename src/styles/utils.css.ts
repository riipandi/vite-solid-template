import { createSprinkles, defineProperties } from '@vanilla-extract/sprinkles'
import { colors, shadow } from './colors.css.ts'
import { media, radius, stroke, unit } from './tokens.css.ts'
import type { ControlSize } from './types.ts'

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

const surface = defineProperties({
  properties: {
    backgroundColor,
    borderColor,
    color: foreground,
    boxShadow: shadow
  }
})

export const sprinkles = createSprinkles(layout, surface)
export type Sprinkles = Parameters<typeof sprinkles>[0]
