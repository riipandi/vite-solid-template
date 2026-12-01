/**
 * Design tokens that are the same in light and dark mode, Reshaped structure:
 * layers, units, radius, stroke, fonts and text styles, motion, z-index and
 * viewports. Colours and shadows live in colors.css.ts.
 *
 * Each group is a set of CSS variables named after the group and key:
 * `unit.x4` → `--unit-x4`, `fontFamily.body` → `--font-family-body`.
 */

import { createGlobalThemeContract, styleVariants } from '@vanilla-extract/css'
import { globalLayer, globalStyle } from '@vanilla-extract/css'
import type { TextSize, TextStyle, TitleLevel } from './types.ts'

/* Layers ------------------------------------------------------------------ */

/**
 * Cascade layers for global CSS only, like Reshaped's `rs.reset`:
 * reset → theme → base. Component, element and page styles stay unlayered, so
 * they win over resets and base element styles. Declared here because every
 * stylesheet imports this file first.
 */
export const resetLayer = globalLayer('reset')
export const themeLayer = globalLayer('theme')
export const baseLayer = globalLayer('base')

/**
 * Defines one variable group on `:root` and returns its `var()` references.
 * Variables are named `--<group>-<key>`: `unit.x4` → `--unit-x4`.
 */
function defineVars<T extends Record<string, string>>(group: string, values: T) {
  const vars = createGlobalThemeContract(values, (_value, path) => [group, ...path].join('-'))
  const assigned = Object.fromEntries(Object.keys(values).map((key) => [vars[key], values[key]]))
  globalStyle(':root', { '@layer': { [themeLayer]: { vars: assigned } } })
  return vars
}

/* Measurement ------------------------------------------------------------- */

/** Spacing and sizing in 4px units: `x4` is 16px. */
export const unit = defineVars('unit', {
  x0_5: '0.125rem',
  x1: '0.25rem',
  x1_5: '0.375rem',
  x2: '0.5rem',
  x3: '0.75rem',
  x4: '1rem',
  x5: '1.25rem',
  x6: '1.5rem',
  x7: '1.75rem',
  x8: '2rem',
  x9: '2.25rem',
  x10: '2.5rem'
})

export const radius = defineVars('radius', {
  small: '0.25rem',
  medium: '0.375rem',
  large: '0.625rem',
  circular: '9999px'
})

/** Line widths: borders, rings and the focus outline. */
export const stroke = defineVars('stroke', { thin: '1px', focus: '1.5px' })

/* Typography -------------------------------------------------------------- */

export const fontFamily = defineVars('font-family', {
  title: 'Geom, ui-sans-serif, system-ui, sans-serif',
  body: 'Geom, ui-sans-serif, system-ui, sans-serif',
  monospace: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
})

export const fontWeight = defineVars('font-weight', {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
  black: '900'
})

/* Text styles ------------------------------------------------------------- */

/**
 * Text styles. Names follow the design system (title, label, paragraph);
 * values follow Reshaped's font tokens:
 *   title.h1–h6   Reshaped featured-1–6 (title family, semibold)
 *   paragraph.*   Reshaped body-1–2 and caption-1–2 (regular), plus `large`
 *                 with featured-6 metrics
 *   label.*       Same sizes as paragraph in medium weight, as Reshaped uses
 *                 for buttons and other controls
 * Letter spacing stays `normal`, as in Reshaped.
 */

const style = (
  family: keyof typeof fontFamily,
  weight: keyof typeof fontWeight,
  fontSize: string,
  lineHeight: string
): TextStyle => ({
  fontFamily: fontFamily[family],
  fontWeight: fontWeight[weight],
  fontSize,
  lineHeight,
  letterSpacing: 'normal'
})

const text = (weight: keyof typeof fontWeight): Record<TextSize, TextStyle> => ({
  /** caption-2: 10/12 */
  xxsmall: style('body', weight, '0.625rem', '0.75rem'),
  /** caption-1: 12/16 */
  xsmall: style('body', weight, '0.75rem', '1rem'),
  /** body-2: 14/20 */
  small: style('body', weight, '0.875rem', '1.25rem'),
  /** body-1: 16/24 */
  medium: style('body', weight, '1rem', '1.5rem'),
  /** featured-6 metrics: 18/24 */
  large: style('body', weight, '1.125rem', '1.5rem')
})

/** Text styles as CSS rules, for `globalStyle()` and `'@media'` blocks. */
export const typography: {
  title: Record<TitleLevel, TextStyle>
  label: Record<TextSize, TextStyle>
  paragraph: Record<TextSize, TextStyle>
} = {
  title: {
    h1: style('title', 'semibold', '2.5rem', '2.75rem'),
    h2: style('title', 'semibold', '2rem', '2.25rem'),
    h3: style('title', 'semibold', '1.75rem', '2rem'),
    h4: style('title', 'semibold', '1.5rem', '2rem'),
    h5: style('title', 'semibold', '1.25rem', '1.75rem'),
    h6: style('title', 'semibold', '1.125rem', '1.5rem')
  },
  label: text('medium'),
  paragraph: text('regular')
}

/** Text style classes: `title.h1`, `label.small`, `paragraph.medium`, … */
export const title = styleVariants(typography.title)
export const label = styleVariants(typography.label)
export const paragraph = styleVariants(typography.paragraph)

/* Motion ------------------------------------------------------------------ */

export const duration = defineVars('duration', {
  rapid: '100ms',
  fast: '150ms',
  medium: '250ms',
  slow: '400ms'
})

export const easing = defineVars('easing', {
  /** Persistent and in-place changes. */
  standard: 'cubic-bezier(0.2, 0, 0, 1)',
  /** Exit, moving away. */
  accelerate: 'cubic-bezier(0.4, 0, 1, 1)',
  /** Enter, appearing. */
  decelerate: 'cubic-bezier(0, 0, 0.2, 1)'
})

/* Layout ------------------------------------------------------------------ */

export const zIndex = defineVars('z-index', {
  relative: '10',
  absolute: '100',
  fixed: '200'
})

/** Minimum width of each viewport in px; `small` starts at 0. */
export const viewport = {
  medium: 660,
  large: 900,
  xlarge: 1280
}

/**
 * Mobile-first media queries: `{ '@media': { [media.medium]: … } }`. The base
 * style is the small one, so there is no `small` query.
 */
export const media = {
  medium: `screen and (min-width: ${viewport.medium / 16}rem)`,
  large: `screen and (min-width: ${viewport.large / 16}rem)`,
  xlarge: `screen and (min-width: ${viewport.xlarge / 16}rem)`
}
