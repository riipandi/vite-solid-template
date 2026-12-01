import { Polymorphic, type PolymorphicProps } from '@kobalte/core/polymorphic'
import { Dynamic } from '@solidjs/web'
import type { JSX, ValidComponent } from '@solidjs/web'
import { omit } from 'solid-js'
import type { Component } from 'solid-js'
import { unit } from '#/styles/tokens.css.ts'
import type { ControlSize } from '#/styles/types.ts'
import { glyphSize } from '#/styles/utils.css.ts'
import * as styles from './icon.css.ts'

export type IconColor = keyof typeof styles.color
export type IconSize = ControlSize | number | string

/** A glyph component: a Keyline icon (`~icons/keyline-icons/check`) or any component that renders one `<svg>`. */
export type IconGlyph = Component<JSX.SvgSVGAttributes<SVGSVGElement>>

/**
 * Sizes and colours one glyph, following Reshaped's Icon. The glyph comes in as
 * `svg`; each component imports the Keyline icons it needs directly. The icon is
 * hidden from assistive technology unless it has a `label`, in which case it is
 * an image with that name. Polymorphic like Kobalte's parts: `as` picks the
 * wrapper element.
 */
export type IconOptions = {
  class?: string
  /** Object form only, so it can merge with `size`. */
  style?: JSX.CSSProperties
  /** The glyph to draw. */
  svg: IconGlyph
  /**
   * A control size (`medium`: 16px, the size a button of that size draws), a number of
   * units (`4` is 16px), or a CSS length. Without it the icon is as tall as the text.
   */
  size?: IconSize
  /** Foreground colour token; without it the glyph takes the current text colour. */
  color?: IconColor
  /** Take the glyph's own width instead of a square box. */
  autoWidth?: boolean
  /** Accessible name. Without it the icon is decorative and `aria-hidden`. */
  label?: string
}

export type IconProps<T extends ValidComponent = 'span'> = PolymorphicProps<T, IconOptions>

const ownProps = ['as', 'class', 'style', 'svg', 'size', 'color', 'autoWidth', 'label'] as const

/** Control sizes are px numbers, units are multiples of `unit.x1`, anything else is a CSS length. */
function height(size: IconSize | undefined) {
  if (size === undefined) return undefined
  if (typeof size === 'number') return `calc(${unit.x1} * ${size})`
  if (size in glyphSize) return `${glyphSize[size as ControlSize] / 16}rem`
  return size
}

export function Icon<T extends ValidComponent = 'span'>(props: IconProps<T>) {
  const rest = omit(props as IconProps, ...ownProps)

  return (
    <Polymorphic
      {...rest}
      as={props.as ?? 'span'}
      class={[
        styles.root,
        props.autoWidth && styles.autoWidth,
        props.color && styles.color[props.color],
        props.class
      ]}
      style={{ height: height(props.size), ...props.style }}
      role={props.label ? 'img' : undefined}
      aria-label={props.label}
      aria-hidden={props.label ? undefined : 'true'}
    >
      <Dynamic component={props.svg} />
    </Polymorphic>
  )
}
