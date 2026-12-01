import { Button as KButton } from '@kobalte/core/button'
import { Link as KLink } from '@kobalte/core/link'
import type { JSX } from '@solidjs/web'
import { children, createMemo, omit, Show } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import type { ColorRole, ControlSize } from '#/styles/types.ts'
import { button, content, icon as iconClass, loader } from './button.css.ts'

export type ButtonColor = ColorRole | 'media' | 'inherit'
export type ButtonVariant = 'solid' | 'outline' | 'ghost'
export type ButtonSize = ControlSize

/**
 * Visual props (color, variant, size, …) select the style. Native attributes (`type`, `aria-label`, `onClick`, …) pass through to the
 * element, so there is no separate `attributes` prop.
 */
export type ButtonProps = Omit<ComponentProps<typeof KButton>, 'color'> & {
  /** Colour scheme. `media` sits on images and video; `inherit` takes the current text colour. @default 'neutral' */
  color?: ButtonColor
  /** Render variant. @default 'solid' */
  variant?: ButtonVariant
  /** Icon at the start. Without children it renders a square icon-only button that needs an `aria-label`. */
  icon?: JSX.Element
  /** Icon at the end. */
  endIcon?: JSX.Element
  /** @default 'medium' */
  size?: ButtonSize
  /** Fully rounded corners. */
  rounded?: boolean
  /** Show a loader instead of the content and block interaction, keeping the button size and colours. */
  loading?: boolean
  /** `aria-label` for the loading indicator. */
  loadingAriaLabel?: string
  /** Add a shadow. Ignored for the ghost variant and the media colour. */
  raised?: boolean
  /** Take the full width of the parent. */
  fullWidth?: boolean
  /** Keep the hover style applied, e.g. while the menu it opens is visible. */
  highlighted?: boolean
  /** Render a link instead of a button. */
  href?: string
}

export function Button(props: ButtonProps) {
  const rest = omit(
    props,
    'color',
    'variant',
    'icon',
    'endIcon',
    'size',
    'rounded',
    'loading',
    'loadingAriaLabel',
    'raised',
    'fullWidth',
    'highlighted',
    'href',
    'class',
    'children',
    'disabled'
  )

  /** Link branch: `type` is a button-only attribute. */
  const linkRest = omit(rest, 'type')
  const resolved = children(() => props.children)

  const iconOnly = createMemo(() => Boolean((props.icon || props.endIcon) && !resolved()))

  const className = () => [
    button({
      variant: props.variant,
      color: props.color,
      size: props.size,
      iconOnly: iconOnly(),
      rounded: props.rounded,
      fullWidth: props.fullWidth,
      highlighted: props.highlighted,
      raised: props.raised
    }),
    props.class
  ]

  const body = () => (
    <>
      <Show when={props.loading}>
        <span class={loader} role='status' aria-label={props.loadingAriaLabel} />
      </Show>
      <span class={content}>
        <Show when={props.icon}>
          <span class={iconClass} aria-hidden='true'>
            {props.icon}
          </span>
        </Show>
        {resolved()}
        <Show when={props.endIcon}>
          <span class={iconClass} aria-hidden='true'>
            {props.endIcon}
          </span>
        </Show>
      </span>
    </>
  )

  return (
    <Show
      when={props.href}
      fallback={
        <KButton
          {...rest}
          class={className()}
          disabled={props.disabled || props.loading}
          data-loading={props.loading ? '' : undefined}
          aria-busy={props.loading ? 'true' : undefined}
        >
          {body()}
        </KButton>
      }
    >
      <KLink
        {...linkRest}
        href={props.href}
        class={className()}
        disabled={props.disabled || props.loading}
        data-loading={props.loading ? '' : undefined}
        aria-busy={props.loading ? 'true' : undefined}
      >
        {body()}
      </KLink>
    </Show>
  )
}
