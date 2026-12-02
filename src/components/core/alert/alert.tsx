import { Alert as KAlert } from '@kobalte/core/alert'
import type { JSX } from '@solidjs/web'
import { omit, Show } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import { Icon } from '#/components/extra/icon'
import type { IconGlyph } from '#/components/extra/icon'
import { unit } from '#/styles/tokens.css.ts'
import type { ColorRole } from '#/styles/types.ts'
import {
  actions,
  alert,
  body,
  bodyInline,
  description,
  icon as iconStyle,
  message,
  messageInline,
  title
} from './alert.css.ts'

export type AlertColor = ColorRole

/**
 * A short message that needs attention, on Kobalte's Alert
 * (`https://kobalte.dev/docs/core/components/alert`) with the look of Reshaped's
 * Alert (`https://www.reshaped.so/docs/components/alert`). A `critical` alert
 * keeps Kobalte's `alert` role, which interrupts; the others are a polite
 * `status`.
 */
export type AlertProps = Omit<ComponentProps<typeof KAlert>, 'color' | 'title'> & {
  /** @default 'neutral' */
  color?: AlertColor
  /** Glyph at the start, tinted by the colour. */
  icon?: IconGlyph
  title?: JSX.Element
  /** Buttons and links under the message, or beside it when `inline`. */
  actionsSlot?: JSX.Element
  /** Put the actions to the right of the message. */
  inline?: boolean
  /** Square the box off and pull it out of its container's padding by this many units. */
  bleed?: number
}

export function Alert(props: AlertProps) {
  const rest = omit(
    props,
    'color',
    'icon',
    'title',
    'actionsSlot',
    'inline',
    'bleed',
    'class',
    'style',
    'children'
  )

  return (
    <KAlert
      role={props.color === 'critical' ? 'alert' : 'status'}
      {...rest}
      class={[alert({ color: props.color, bleed: props.bleed !== undefined }), props.class]}
      style={{
        ...(props.bleed === undefined
          ? {}
          : { 'margin-inline': `calc(${unit.x1} * ${props.bleed} * -1)` }),
        ...(typeof props.style === 'object' ? props.style : {})
      }}
    >
      <Show when={props.icon}>
        {(glyph) => (
          <div class={iconStyle}>
            <Icon
              svg={glyph()}
              size={4}
              color={!props.color || props.color === 'neutral' ? 'neutralFaded' : props.color}
            />
          </div>
        )}
      </Show>
      <div class={[body, props.inline && bodyInline]}>
        <div class={[message, props.inline && messageInline]}>
          <Show when={props.title}>
            <span class={title}>{props.title}</span>
          </Show>
          <Show when={props.title && props.children && props.inline}> </Show>
          <Show when={props.children}>
            <span class={description}>{props.children}</span>
          </Show>
        </div>
        <Show when={props.actionsSlot}>
          <div class={actions}>{props.actionsSlot}</div>
        </Show>
      </div>
    </KAlert>
  )
}
