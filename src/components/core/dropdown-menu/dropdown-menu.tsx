import { DropdownMenu as KDropdownMenu } from '@kobalte/core/dropdown-menu'
import type { JSX } from '@solidjs/web'
import { createContext, createSignal, omit, Show, useContext } from 'solid-js'
import type { Accessor, ComponentProps } from 'solid-js'
import IconCheck from '~icons/keyline-icons/check'
import IconChevronRight from '~icons/keyline-icons/chevron-right'
import { Icon } from '#/components/extra/icon'
import type { IconGlyph } from '#/components/extra/icon'
import { unit } from '#/styles/tokens.css.ts'
import { menuItem, surface } from '#/styles/utils.css.ts'
import type { MenuItemVariants } from '#/styles/utils.css.ts'
import { Button } from '../button'
import type { ButtonProps } from '../button'
import { placementOf } from '../popover/position.ts'
import type { FloatingPosition } from '../popover/position.ts'
import {
  group,
  groupLabel,
  indicatorSlot,
  item,
  itemAdornment,
  itemLabel,
  panel,
  separator,
  subChevron
} from './dropdown-menu.css.ts'

export type MenuSize = NonNullable<MenuItemVariants['size']>
export type MenuItemColor = NonNullable<MenuItemVariants['color']>

/** The size a menu root shares with its rows; the context menu provides it too. */
export const MenuSizeContext = createContext<{ size: Accessor<MenuSize> }>({ size: () => 'medium' })

/** Whether the menu is open, for the trigger. */
const MenuOpenContext = createContext<{ open: Accessor<boolean> }>({ open: () => false })

/** Glyph size in units per row size, as Reshaped's MenuItem. */
const glyphUnits = { small: 3.5, medium: 4, large: 5 } as const

/**
 * A menu opened by a button, on Kobalte's DropdownMenu
 * (`https://kobalte.dev/docs/core/components/dropdown-menu`) with the look of
 * Reshaped's DropdownMenu (`https://www.reshaped.so/docs/components/dropdown-menu`).
 * State comes from Kobalte: `open`, `defaultOpen`, `onOpenChange(open)`, `modal`
 * (on by default: the page is inert and does not scroll while the menu is open).
 * The arrow keys, Home, End, typeahead, Enter, and Space move and activate rows,
 * `Escape` closes the top-most menu and returns focus to the trigger, and the
 * right and left arrows open and close a sub-menu. `Size` is set once on the root.
 * Anatomy: `.Trigger`, `.Content` (renders its own portal), `.Item`,
 * `.CheckboxItem`, `.RadioGroup` with `.RadioItem`, `.Group` with `.GroupLabel`,
 * `.Separator`, `.Sub` with `.SubTrigger` and `.SubContent`.
 */
export type DropdownMenuProps = Omit<ComponentProps<typeof KDropdownMenu>, 'placement'> & {
  /** Where the menu opens. It flips when it would leave the viewport. @default 'bottom-start' */
  position?: FloatingPosition
  /** Row size. @default 'medium' */
  size?: MenuSize
}

function DropdownMenuRoot(props: DropdownMenuProps) {
  const rest = omit(props, 'position', 'size', 'onOpenChange')
  const [changed, setChanged] = createSignal<boolean>()

  return (
    <MenuSizeContext value={{ size: () => props.size ?? 'medium' }}>
      <MenuOpenContext
        value={{ open: () => props.open ?? changed() ?? props.defaultOpen ?? false }}
      >
        <KDropdownMenu
          gutter={4}
          {...rest}
          onOpenChange={(value) => {
            setChanged(value)
            props.onOpenChange?.(value)
          }}
          placement={placementOf(props.position ?? 'bottom-start')}
        />
      </MenuOpenContext>
    </MenuSizeContext>
  )
}

/** Kobalte's trigger rendered as a Button; it takes every Button prop. */
export type DropdownMenuTriggerProps = Omit<ButtonProps, 'href'>

/**
 * While the menu is open Kobalte hides the page from assistive technology, trigger
 * included, and keeps the trigger tabbable behind its focus trap, which axe reports
 * as focusable content inside `aria-hidden`. The trigger leaves the tab order for
 * as long as the menu is open; closing gives it focus back by script.
 */
function DropdownMenuTrigger(props: DropdownMenuTriggerProps) {
  const { open } = useContext(MenuOpenContext)

  return <KDropdownMenu.Trigger as={Button} {...props} tabIndex={open() ? -1 : props.tabIndex} />
}

/**
 * Kobalte's root content focuses itself when it opens, which leaves a row the
 * keyboard opened on highlighted but not focused, so Enter, Space, and ArrowRight
 * do nothing until an arrow key moves the highlight. Its sub-menu content skips
 * that focus, and so does this: the list then focuses the highlighted row.
 */
export function skipContentFocus(event: Event) {
  event.preventDefault()
}

function DropdownMenuContent(props: ComponentProps<typeof KDropdownMenu.Content>) {
  const rest = omit(props, 'class', 'onOpenAutoFocus')

  return (
    <KDropdownMenu.Portal>
      <KDropdownMenu.Content
        {...rest}
        onOpenAutoFocus={(event) => {
          props.onOpenAutoFocus?.(event)
          skipContentFocus(event)
        }}
        class={[surface(), panel, props.class]}
      />
    </KDropdownMenu.Portal>
  )
}

/** What a row holds besides its label. */
export type MenuRowOptions = {
  /** Glyph at the start. */
  icon?: IconGlyph
  /** Element at the start, used when there is no `icon`. */
  startSlot?: JSX.Element
  /** Element at the end, such as a keyboard shortcut. */
  endSlot?: JSX.Element
  /** `critical` marks a destructive row. @default 'neutral' */
  color?: MenuItemColor
}

const rowOptions = ['icon', 'startSlot', 'endSlot', 'color', 'class'] as const

/**
 * The start glyph or slot, the label, and the end element of a row. The row is named
 * by its whole content, so a shortcut in the end slot is part of the name, as axe's
 * label-content-name-mismatch rule wants.
 */
function RowContent(props: MenuRowOptions & { children?: JSX.Element }) {
  const { size } = useContext(MenuSizeContext)

  return (
    <>
      <Show when={props.icon}>
        {(glyph) => (
          <Icon svg={glyph()} size={glyphUnits[size()]} autoWidth class={itemAdornment} />
        )}
      </Show>
      <Show when={!props.icon && props.startSlot}>
        <div class={itemAdornment}>{props.startSlot}</div>
      </Show>
      <span class={itemLabel}>{props.children}</span>
      <Show when={props.endSlot}>
        <div class={itemAdornment}>{props.endSlot}</div>
      </Show>
    </>
  )
}

export type DropdownMenuItemProps = ComponentProps<typeof KDropdownMenu.Item> & MenuRowOptions

function DropdownMenuItem(props: DropdownMenuItemProps) {
  const { size } = useContext(MenuSizeContext)
  const rest = omit(props, ...rowOptions, 'children')

  return (
    <KDropdownMenu.Item
      {...rest}
      class={[menuItem({ size: size(), color: props.color ?? 'neutral' }), props.class]}
    >
      <RowContent icon={props.icon} startSlot={props.startSlot} endSlot={props.endSlot}>
        {props.children}
      </RowContent>
    </KDropdownMenu.Item>
  )
}

/** A row that toggles on its own, with a check in a slot reserved at the start. */
export type DropdownMenuCheckboxItemProps = Omit<
  ComponentProps<typeof KDropdownMenu.CheckboxItem>,
  'indeterminate'
> &
  Pick<MenuRowOptions, 'endSlot' | 'color'>

function DropdownMenuCheckboxItem(props: DropdownMenuCheckboxItemProps) {
  const { size } = useContext(MenuSizeContext)
  const rest = omit(props, 'endSlot', 'color', 'class', 'children')

  return (
    <KDropdownMenu.CheckboxItem
      {...rest}
      class={[menuItem({ size: size(), color: props.color ?? 'neutral' }), props.class]}
    >
      <span class={indicatorSlot} style={{ width: `calc(${unit.x1} * ${glyphUnits[size()]})` }}>
        <KDropdownMenu.ItemIndicator>
          <Icon svg={IconCheck} size={glyphUnits[size()]} autoWidth />
        </KDropdownMenu.ItemIndicator>
      </span>
      <RowContent endSlot={props.endSlot}>{props.children}</RowContent>
    </KDropdownMenu.CheckboxItem>
  )
}

/** A row of a `RadioGroup`; its dot sits in a slot reserved at the start. */
export type DropdownMenuRadioItemProps = ComponentProps<typeof KDropdownMenu.RadioItem> &
  Pick<MenuRowOptions, 'endSlot' | 'color'>

function DropdownMenuRadioItem(props: DropdownMenuRadioItemProps) {
  const { size } = useContext(MenuSizeContext)
  const rest = omit(props, 'endSlot', 'color', 'class', 'children')

  return (
    <KDropdownMenu.RadioItem
      {...rest}
      class={[menuItem({ size: size(), color: props.color ?? 'neutral' }), props.class]}
    >
      <span class={indicatorSlot} style={{ width: `calc(${unit.x1} * ${glyphUnits[size()]})` }}>
        <KDropdownMenu.ItemIndicator>
          <Icon svg={IconCheck} size={glyphUnits[size()]} autoWidth />
        </KDropdownMenu.ItemIndicator>
      </span>
      <RowContent endSlot={props.endSlot}>{props.children}</RowContent>
    </KDropdownMenu.RadioItem>
  )
}

function DropdownMenuGroup(props: ComponentProps<typeof KDropdownMenu.Group>) {
  const rest = omit(props, 'class')

  return <KDropdownMenu.Group {...rest} class={[group, props.class]} />
}

function DropdownMenuGroupLabel(props: ComponentProps<typeof KDropdownMenu.GroupLabel>) {
  const rest = omit(props, 'class')

  return <KDropdownMenu.GroupLabel {...rest} class={[groupLabel, props.class]} />
}

function DropdownMenuSeparator(props: ComponentProps<typeof KDropdownMenu.Separator>) {
  const rest = omit(props, 'class')

  return <KDropdownMenu.Separator {...rest} class={[separator, props.class]} />
}

/**
 * The sub-menu opens beside its trigger, shifted by the panel's padding and
 * border so its first row lines up with the trigger.
 */
function DropdownMenuSub(props: ComponentProps<typeof KDropdownMenu.Sub>) {
  return <KDropdownMenu.Sub gutter={2} shift={-5} {...props} />
}

export type DropdownMenuSubTriggerProps = ComponentProps<typeof KDropdownMenu.SubTrigger> &
  Omit<MenuRowOptions, 'endSlot'>

function DropdownMenuSubTrigger(props: DropdownMenuSubTriggerProps) {
  const { size } = useContext(MenuSizeContext)
  const rest = omit(props, ...rowOptions, 'children')

  return (
    <KDropdownMenu.SubTrigger
      {...rest}
      class={[menuItem({ size: size(), color: props.color ?? 'neutral' }), item, props.class]}
    >
      <RowContent
        icon={props.icon}
        startSlot={props.startSlot}
        endSlot={
          <Icon svg={IconChevronRight} size={glyphUnits[size()]} autoWidth class={subChevron} />
        }
      >
        {props.children}
      </RowContent>
    </KDropdownMenu.SubTrigger>
  )
}

function DropdownMenuSubContent(props: ComponentProps<typeof KDropdownMenu.SubContent>) {
  const rest = omit(props, 'class')

  return (
    <KDropdownMenu.Portal>
      <KDropdownMenu.SubContent {...rest} class={[surface(), panel, props.class]} />
    </KDropdownMenu.Portal>
  )
}

export const DropdownMenu = Object.assign(DropdownMenuRoot, {
  Trigger: DropdownMenuTrigger,
  Content: DropdownMenuContent,
  Item: DropdownMenuItem,
  CheckboxItem: DropdownMenuCheckboxItem,
  RadioGroup: KDropdownMenu.RadioGroup,
  RadioItem: DropdownMenuRadioItem,
  Group: DropdownMenuGroup,
  GroupLabel: DropdownMenuGroupLabel,
  Separator: DropdownMenuSeparator,
  Sub: DropdownMenuSub,
  SubTrigger: DropdownMenuSubTrigger,
  SubContent: DropdownMenuSubContent
})
