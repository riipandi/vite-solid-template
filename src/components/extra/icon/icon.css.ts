import { globalStyle, style, styleVariants } from '@vanilla-extract/css'
import { colors } from '#/styles/colors.css.ts'
import { duration, easing } from '#/styles/tokens.css.ts'

/**
 * Icon box: square, as tall as the text by default. A `size` prop sets the
 * height inline; the glyph fills the box and keeps its aspect ratio.
 */
export const root = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  height: '1em',
  aspectRatio: '1',
  transitionProperty: 'color',
  transitionDuration: duration.fast,
  transitionTimingFunction: easing.standard
})

/** The box takes the glyph's own width instead of staying square. */
export const autoWidth = style({ aspectRatio: 'auto', width: 'auto' })

/** Foreground colour tokens; without one the glyph takes the current text colour. */
export const color = styleVariants(colors.foreground, (value) => ({ color: value }))

globalStyle(`${root} > svg`, {
  display: 'block',
  width: 'auto',
  minWidth: '100%',
  height: '100%'
})
