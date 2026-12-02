import { Polymorphic, type PolymorphicProps } from '@kobalte/core/polymorphic'
import type { JSX, ValidComponent } from '@solidjs/web'
import { omit } from 'solid-js'
import type { Responsive, TextVariant } from '#/styles/types.ts'
import * as styles from './text.css.ts'

export type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold' | 'extrabold'
export type TextColor = keyof typeof styles.color

/**
 * Text with a design system style. Without `variant`, size, weight and family
 * are inherited from the parent; without `color`, so is the colour. Title
 * variants render as h1 to h6 and the rest as div, unless `as` says otherwise.
 * Polymorphic like Kobalte's parts: `as` picks the element or component, and
 * its own props are typed, e.g. `<Text as='a' href='/'>`.
 */
export type TextOptions = {
  class?: string
  style?: JSX.CSSProperties
  /** Text style: `title.h1`–`title.h6`, `label.*` or `paragraph.*` (`xxsmall`–`large`). */
  variant?: Responsive<TextVariant>
  /** Overrides the weight of the variant. */
  weight?: Responsive<TextWeight>
  /** Foreground colour token, e.g. `neutralFaded`. */
  color?: TextColor
  align?: Responsive<'start' | 'center' | 'end'>
  /** Balance line lengths, useful for headings. */
  wrap?: 'balance'
  decoration?: 'line-through'
  /** Truncate after this many lines. */
  maxLines?: number
  /** Tabular figures, so digits keep the same width. */
  numeric?: boolean
  monospace?: boolean
}

export type TextProps<T extends ValidComponent = 'div'> = PolymorphicProps<T, TextOptions>

/** The variant used to pick the default tag: the largest viewport's value. */
function largestVariant(variant: TextProps['variant']) {
  if (typeof variant === 'string' || variant === undefined) return variant
  return variant.xlarge ?? variant.large ?? variant.medium ?? variant.small
}

const ownProps = [
  'as',
  'class',
  'style',
  'variant',
  'weight',
  'color',
  'align',
  'wrap',
  'decoration',
  'maxLines',
  'numeric',
  'monospace'
] as const

export function Text<T extends ValidComponent = 'div'>(props: TextProps<T>) {
  const rest = omit(props as TextProps, ...ownProps)

  /** Title variants default to h1–h6, everything else to div. */
  const tag = (): ValidComponent => {
    if (props.as) return props.as
    const variant = largestVariant(props.variant)
    return variant?.startsWith('title.') ? (variant.slice(6) as ValidComponent) : 'div'
  }

  const style = (): JSX.CSSProperties => ({
    ...(props.maxLines === undefined ? {} : { '-webkit-line-clamp': String(props.maxLines) }),
    ...props.style
  })

  return (
    <Polymorphic
      {...rest}
      as={tag()}
      class={[
        styles.root,
        styles.textAtoms({ font: props.variant, fontWeight: props.weight, textAlign: props.align }),
        props.color && styles.color[props.color],
        props.wrap === 'balance' && styles.balance,
        props.decoration === 'line-through' && styles.lineThrough,
        props.maxLines !== undefined && styles.clamp,
        props.maxLines === 1 && styles.breakAll,
        props.numeric && styles.numeric,
        props.monospace && styles.monospace,
        props.class
      ]}
      style={style()}
    />
  )
}
