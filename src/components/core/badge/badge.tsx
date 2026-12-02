import { Badge as KBadge } from '@kobalte/core/badge'
import { children, omit, Show } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import IconX from '~icons/keyline-icons/x'
import { Icon } from '#/components/extra/icon'
import type { IconGlyph } from '#/components/extra/icon'
import type { ColorRole } from '#/styles/types.ts'
import { badge, content, dismiss, glyph, text } from './badge.css.ts'

export type BadgeColor = ColorRole
export type BadgeVariant = 'solid' | 'faded'
export type BadgeSize = 'small' | 'medium' | 'large'

type BadgeOptions = {
  /** @default 'neutral' */
  color?: BadgeColor
  /** @default 'solid' */
  variant?: BadgeVariant
  /** @default 'medium' */
  size?: BadgeSize
  /** Fully rounded corners. */
  rounded?: boolean
  /** Glyph at the start. */
  icon?: IconGlyph
  /** Glyph at the end. */
  endIcon?: IconGlyph
  /** Mark a badge that stands for an active state. */
  highlighted?: boolean
}

/** A dismiss button needs an accessible name, so the two props come together. */
type BadgeDismiss =
  | { onDismiss: () => void; dismissAriaLabel: string }
  | { onDismiss?: undefined; dismissAriaLabel?: undefined }

/**
 * A short status or count, announced as a status by Kobalte's Badge
 * (`https://kobalte.dev/docs/core/components/badge`) and drawn like Reshaped's
 * Badge (`https://www.reshaped.so/docs/components/badge`). With no text and no
 * icon it collapses to a dot, so give it a `textValue` or `aria-label`.
 */
export type BadgeProps = Omit<ComponentProps<typeof KBadge>, 'color'> & BadgeOptions & BadgeDismiss

const iconSize = { small: 3, medium: 3.5, large: 4 } as const

export function Badge(props: BadgeProps) {
  const rest = omit(
    props,
    'color',
    'variant',
    'size',
    'rounded',
    'icon',
    'endIcon',
    'highlighted',
    'onDismiss',
    'dismissAriaLabel',
    'class',
    'children'
  )
  const resolved = children(() => props.children)
  const empty = () => !resolved() && !props.icon && !props.endIcon && !props.onDismiss
  const size = () => iconSize[props.size ?? 'medium']

  return (
    <KBadge
      {...rest}
      class={[
        badge({
          color: props.color,
          variant: props.variant,
          size: props.size,
          rounded: props.rounded,
          highlighted: props.highlighted,
          empty: empty()
        }),
        props.class
      ]}
    >
      <Show when={!empty()}>
        <span class={content}>
          <Show when={props.icon}>
            {(icon) => <Icon svg={icon()} autoWidth size={size()} class={glyph} />}
          </Show>
          <Show when={resolved()}>
            <span class={text}>{resolved()}</span>
          </Show>
          <Show when={props.endIcon}>
            {(icon) => <Icon svg={icon()} autoWidth size={size()} class={glyph} />}
          </Show>
          <Show when={props.onDismiss}>
            <button
              type='button'
              class={dismiss}
              aria-label={props.dismissAriaLabel}
              onClick={() => props.onDismiss?.()}
            >
              <Icon svg={IconX} size={size()} />
            </button>
          </Show>
        </span>
      </Show>
    </KBadge>
  )
}
