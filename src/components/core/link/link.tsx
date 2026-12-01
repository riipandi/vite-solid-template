import { Link as KLink } from '@kobalte/core/link'
import { omit, Show } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import { Icon } from '#/components/extra/icon'
import type { IconGlyph } from '#/components/extra/icon'
import { link } from './link.css.ts'

export type LinkColor = 'primary' | 'critical' | 'positive' | 'warning' | 'inherit'
export type LinkVariant = 'underline' | 'plain'

/**
 * A link to a page or a resource, on Kobalte's Link
 * (`https://kobalte.dev/docs/core/components/link`) with the look of Reshaped's
 * Link (`https://www.reshaped.so/docs/components/link`). `disabled` takes the
 * `href` off the element and sets `aria-disabled`.
 */
export type LinkProps = Omit<ComponentProps<typeof KLink>, 'color'> & {
  /** @default 'primary' */
  color?: LinkColor
  /** @default 'underline' */
  variant?: LinkVariant
  /** Glyph at the start. */
  icon?: IconGlyph
}

export function Link(props: LinkProps) {
  const rest = omit(props, 'color', 'variant', 'icon', 'class', 'children')

  return (
    <KLink
      {...rest}
      class={[
        link({ color: props.color, variant: props.variant, withIcon: Boolean(props.icon) }),
        props.class
      ]}
    >
      <Show when={props.icon}>{(icon) => <Icon svg={icon()} />}</Show>
      {props.children}
    </KLink>
  )
}
