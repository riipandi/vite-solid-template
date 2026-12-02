import { Divider as KDivider } from '@kobalte/core/divider'
import type { JSX } from '@solidjs/web'
import { omit, Show } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import { Text } from '#/components/extra/text'
import { unit } from '#/styles/tokens.css.ts'
import { divider, label } from './divider.css.ts'

export type DividerColor = 'neutralFaded' | 'neutral'
export type DividerContentPosition = 'start' | 'center' | 'end'

/**
 * A thin line, with an optional label, that groups content. Behaviour and the
 * separator semantics come from Kobalte's Divider (`https://kobalte.dev/docs/core/components/divider`),
 * the look from Reshaped's Divider (`https://www.reshaped.so/docs/components/divider`).
 */
export type DividerProps = Omit<ComponentProps<typeof KDivider>, 'orientation' | 'inset'> & {
  /** Draw a vertical line; the label is not shown. */
  vertical?: boolean
  /** Take no space, so the line works as a border of the component around it. */
  blank?: boolean
  /** Inset from the container bounds, in units. */
  inset?: number
  /** @default 'neutralFaded' */
  color?: DividerColor
  /** Where the label sits. @default 'center' */
  contentPosition?: DividerContentPosition
  /** The label. */
  children?: JSX.Element
}

export function Divider(props: DividerProps) {
  const rest = omit(
    props,
    'vertical',
    'blank',
    'inset',
    'color',
    'contentPosition',
    'class',
    'style',
    'children'
  )

  const inset = () => (props.inset === undefined ? undefined : `calc(${unit.x1} * ${props.inset})`)

  return (
    <KDivider
      {...rest}
      orientation={props.vertical ? 'vertical' : 'horizontal'}
      class={[
        divider({
          color: props.color,
          vertical: props.vertical,
          blank: props.blank,
          contentPosition: props.children ? (props.contentPosition ?? 'center') : undefined
        }),
        props.class
      ]}
      style={{
        ...(props.vertical ? { 'padding-block': inset() } : { 'padding-inline': inset() }),
        ...(typeof props.style === 'object' ? props.style : {})
      }}
    >
      <Show when={props.children}>
        <Text as='span' variant='paragraph.xsmall' color='neutralFaded' class={label}>
          {props.children}
        </Text>
      </Show>
    </KDivider>
  )
}
