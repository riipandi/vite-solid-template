import { Polymorphic, type PolymorphicProps } from '@kobalte/core/polymorphic'
import type { JSX, ValidComponent } from '@solidjs/web'
import { omit } from 'solid-js'
import { unit } from '#/styles/tokens.css.ts'
import type { Responsive } from '#/styles/types.ts'
import { type Sprinkles, sprinkles } from '#/styles/utils.css.ts'

type Direction = 'row' | 'column' | 'row-reverse' | 'column-reverse'
type Align = 'start' | 'center' | 'end' | 'stretch' | 'baseline'
type Justify = 'start' | 'center' | 'end' | 'space-between'
type Size = string | number

/**
 * Layout container. Units are base-unit multipliers: `gap={4}` is 16px. Solid conventions apply
 * for the rest: `class`, `style`, `children` and native attributes pass
 * through. Polymorphic like Kobalte's parts: `as` picks the element or
 * component, and its own props are typed.
 */
export type ViewOptions = {
  class?: string
  /** Object form only, so it can merge with the size props. */
  style?: JSX.CSSProperties
  /** Flex direction. Passing direction, gap, align or justify makes the View a flex column. */
  direction?: Responsive<Direction>
  /** Gap between children in units. */
  gap?: Responsive<number>
  /** Row directions wrap by default and column directions don't. */
  wrap?: Responsive<boolean>
  align?: Responsive<Align>
  justify?: Responsive<Justify>
  padding?: Responsive<number>
  paddingBlock?: Responsive<number>
  paddingInline?: Responsive<number>
  paddingTop?: Responsive<number>
  paddingBottom?: Responsive<number>
  paddingStart?: Responsive<number>
  paddingEnd?: Responsive<number>
  textAlign?: Responsive<'start' | 'center' | 'end'>
  /** Background colour token; solid fills also set the matching text colour. */
  backgroundColor?: NonNullable<Sprinkles['backgroundColor']>
  /** Border colour token; adds a 1px border on all sides. */
  borderColor?: NonNullable<Sprinkles['borderColor']>
  borderRadius?: Responsive<'small' | 'medium' | 'large' | 'circular'>
  shadow?: NonNullable<Sprinkles['boxShadow']>
  /** Literal CSS value or units. */
  width?: Size
  height?: Size
  minWidth?: Size
  maxWidth?: Size
  minHeight?: Size
  maxHeight?: Size
}

export type ViewProps<T extends ValidComponent = 'div'> = PolymorphicProps<T, ViewOptions>

/** `4` → `x4`, `0.5` → `x0_5`, `0` → `x0`. */
type Unit = Exclude<NonNullable<Sprinkles['gap']>, readonly unknown[] | object>
const toUnit = (value: number) => `x${String(value).replace('.', '_')}` as Unit

function mapResponsive<T, R>(value: Responsive<T> | undefined, map: (value: T) => R) {
  if (value === undefined) return undefined
  if (typeof value !== 'object' || value === null) return map(value as T)
  return Object.fromEntries(
    Object.entries(value).map(([viewport, item]) => [viewport, map(item as T)])
  ) as Exclude<Responsive<R>, R>
}

const size = (value: Size | undefined) =>
  typeof value === 'number' ? `calc(${unit.x1} * ${value})` : value

const isRow = (direction: Direction) => direction.startsWith('row')

const viewProps = [
  'as',
  'class',
  'style',
  'direction',
  'gap',
  'wrap',
  'align',
  'justify',
  'padding',
  'paddingBlock',
  'paddingInline',
  'paddingTop',
  'paddingBottom',
  'paddingStart',
  'paddingEnd',
  'textAlign',
  'backgroundColor',
  'borderColor',
  'borderRadius',
  'shadow',
  'width',
  'height',
  'minWidth',
  'maxWidth',
  'minHeight',
  'maxHeight'
] as const

export function View<T extends ValidComponent = 'div'>(props: ViewProps<T>) {
  const rest = omit(props as ViewProps, ...viewProps)

  const atoms = (): Sprinkles => {
    const flex =
      props.direction !== undefined ||
      props.gap !== undefined ||
      props.align !== undefined ||
      props.justify !== undefined
    const direction = props.direction ?? 'column'
    const wrap =
      props.wrap === undefined
        ? mapResponsive(direction, (value) => (isRow(value) ? 'wrap' : 'nowrap'))
        : mapResponsive(props.wrap, (value) => (value ? 'wrap' : 'nowrap'))

    return {
      display: flex ? 'flex' : undefined,
      flexDirection: flex ? direction : undefined,
      flexWrap: flex ? wrap : undefined,
      gap: mapResponsive(props.gap, toUnit),
      alignItems: props.align,
      justifyContent: props.justify,
      textAlign: props.textAlign,
      padding: mapResponsive(props.padding, toUnit),
      paddingBlock: mapResponsive(props.paddingBlock, toUnit),
      paddingInline: mapResponsive(props.paddingInline, toUnit),
      paddingTop: mapResponsive(props.paddingTop, toUnit),
      paddingBottom: mapResponsive(props.paddingBottom, toUnit),
      paddingInlineStart: mapResponsive(props.paddingStart, toUnit),
      paddingInlineEnd: mapResponsive(props.paddingEnd, toUnit),
      borderRadius: props.borderRadius,
      backgroundColor: props.backgroundColor,
      borderColor: props.borderColor,
      boxShadow: props.shadow
    }
  }

  const style = (): JSX.CSSProperties => ({
    width: size(props.width),
    height: size(props.height),
    'min-width': size(props.minWidth),
    'max-width': size(props.maxWidth),
    'min-height': size(props.minHeight),
    'max-height': size(props.maxHeight),
    ...props.style
  })

  return (
    <Polymorphic
      {...rest}
      as={props.as ?? 'div'}
      class={[sprinkles(atoms()), props.class]}
      style={style()}
    />
  )
}
