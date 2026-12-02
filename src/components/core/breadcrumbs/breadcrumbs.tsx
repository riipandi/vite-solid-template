import { Breadcrumbs as KBreadcrumbs } from '@kobalte/core/breadcrumbs'
import type { JSX } from '@solidjs/web'
import { children, createContext, createMemo, createSignal, omit, Show, useContext } from 'solid-js'
import type { Accessor, ComponentProps } from 'solid-js'
import IconChevronRight from '~icons/keyline-icons/chevron-right'
import IconDotsHorizontal from '~icons/keyline-icons/more-horizontal'
import { Icon } from '#/components/extra/icon'
import type { IconGlyph } from '#/components/extra/icon'
import { Button } from '../button'
import { Link } from '../link'
import type { LinkProps } from '../link'
import { current, item, list, root, separator } from './breadcrumbs.css.ts'

export type BreadcrumbsColor = 'neutral' | 'primary'

type BreadcrumbsContextValue = {
  separator: Accessor<string | IconGlyph | undefined>
}

const BreadcrumbsContext = createContext<BreadcrumbsContextValue>({ separator: () => undefined })

/**
 * The path to the current page, on Kobalte's Breadcrumbs
 * (`https://kobalte.dev/docs/core/components/breadcrumbs`) with the look of Reshaped's
 * Breadcrumbs (`https://www.reshaped.so/docs/components/breadcrumbs`). The root is a
 * labelled `nav` around an ordered list of `Breadcrumbs.Item`s, an item
 * with an `href` or `onClick` being a link and one without being the current
 * page. With `defaultVisibleItems` a long trail shows its first item, a button
 * in place of the hidden ones, and the last items; the button reveals them all.
 */
export type BreadcrumbsProps = Omit<ComponentProps<typeof KBreadcrumbs>, 'separator'> & {
  /** Text, or a glyph, between the items. @default a chevron */
  separator?: string | IconGlyph
  /** `primary` colours the links. @default 'neutral' */
  color?: BreadcrumbsColor
  /** Collapse a trail longer than this (at least 2) behind a button. */
  defaultVisibleItems?: number
  /** Accessible name of the button that reveals the hidden items. @default 'Show all items' */
  expandAriaLabel?: string
  /** Show the hidden items as a plain ellipsis instead of a button. */
  disableExpand?: boolean
}

function BreadcrumbsSeparator() {
  const context = useContext(BreadcrumbsContext)
  const text = () => {
    const value = context.separator()
    return typeof value === 'string' ? value : undefined
  }

  return (
    <KBreadcrumbs.Separator class={separator}>
      <Show when={text()} fallback={<Icon svg={glyph(context.separator())} size={3} />}>
        {text()}
      </Show>
    </KBreadcrumbs.Separator>
  )
}

function glyph(value: string | IconGlyph | undefined): IconGlyph {
  return typeof value === 'function' ? value : IconChevronRight
}

/** The list, built inside Kobalte's root so each item's separator finds its context. */
function BreadcrumbsTrail(
  props: Pick<
    BreadcrumbsProps,
    'children' | 'defaultVisibleItems' | 'expandAriaLabel' | 'disableExpand'
  >
) {
  const items = children(() => props.children)
  const all = createMemo(() => items.toArray())
  const [expanded, setExpanded] = createSignal(false)

  const shown = (): JSX.Element[] => {
    const trail = all() as JSX.Element[]
    const visible = props.defaultVisibleItems
    if (!visible || visible < 2 || expanded() || trail.length <= visible) return trail
    const last = trail.length - visible
    return [
      trail[0]!,
      <li class={item}>
        <Show
          when={!props.disableExpand}
          fallback={
            <Icon
              svg={IconDotsHorizontal}
              size={4}
              label={props.expandAriaLabel ?? 'Hidden items'}
            />
          }
        >
          <Button
            variant='ghost'
            size='small'
            icon={IconDotsHorizontal}
            aria-label={props.expandAriaLabel ?? 'Show all items'}
            onClick={() => setExpanded(true)}
          />
        </Show>
        <BreadcrumbsSeparator />
      </li>,
      ...trail.slice(last + 1)
    ]
  }

  return <ol class={list}>{shown()}</ol>
}

function BreadcrumbsRoot(props: BreadcrumbsProps) {
  const rest = omit(
    props,
    'separator',
    'color',
    'defaultVisibleItems',
    'expandAriaLabel',
    'disableExpand',
    'class',
    'children'
  )

  return (
    <BreadcrumbsContext value={{ separator: () => props.separator }}>
      <KBreadcrumbs {...rest} class={[root[props.color ?? 'neutral'], props.class]}>
        <BreadcrumbsTrail
          defaultVisibleItems={props.defaultVisibleItems}
          expandAriaLabel={props.expandAriaLabel}
          disableExpand={props.disableExpand}
        >
          {props.children}
        </BreadcrumbsTrail>
      </KBreadcrumbs>
    </BreadcrumbsContext>
  )
}

/**
 * One step of the trail. With an `href` or an `onClick` it is a link; without
 * either it is the current page, as plain text. `current` marks a link as the
 * current page too (`aria-current="page"`).
 */
export type BreadcrumbsItemProps = {
  href?: string
  onClick?: LinkProps['onClick']
  /** Glyph before the text of a link. */
  icon?: IconGlyph
  disabled?: boolean
  class?: string
  children?: JSX.Element
  current?: boolean
}

function BreadcrumbsItem(props: BreadcrumbsItemProps) {
  const isLink = () => Boolean(props.href || props.onClick) && !props.current

  return (
    <li class={item}>
      <Show
        when={isLink()}
        fallback={
          <KBreadcrumbs.Link current class={[current, props.class]} disabled={props.disabled}>
            {props.children}
          </KBreadcrumbs.Link>
        }
      >
        <KBreadcrumbs.Link
          as={Link}
          variant='plain'
          color='inherit'
          href={props.href}
          onClick={props.onClick}
          icon={props.icon}
          disabled={props.disabled}
          class={props.class}
        >
          {props.children}
        </KBreadcrumbs.Link>
      </Show>
      <BreadcrumbsSeparator />
    </li>
  )
}

export const Breadcrumbs = Object.assign(BreadcrumbsRoot, { Item: BreadcrumbsItem })
