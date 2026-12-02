import { ContextMenu as KContextMenu } from '@kobalte/core/context-menu'
import { omit } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import { surface } from '#/styles/utils.css.ts'
import { panel } from '../dropdown-menu/dropdown-menu.css.ts'
import { DropdownMenu, MenuSizeContext, skipContentFocus } from '../dropdown-menu/dropdown-menu.tsx'
import type { MenuSize } from '../dropdown-menu/dropdown-menu.tsx'

/**
 * A menu opened at the pointer by a right click, a long press, or the menu key,
 * on Kobalte's ContextMenu
 * (`https://kobalte.dev/docs/core/components/context-menu`) with the look of
 * Reshaped's DropdownMenu, whose rows it shares. State comes from Kobalte:
 * `onOpenChange(open)`, `modal`. The trigger is the area that listens, a `div`
 * the caller sizes and styles. Rows, groups, separators, and sub-menus are the
 * dropdown menu's parts: Kobalte's two menus share them. Anatomy: `.Trigger`,
 * `.Content` (renders its own portal), and the parts of `DropdownMenu`.
 */
export type ContextMenuProps = ComponentProps<typeof KContextMenu> & {
  /** Row size. @default 'medium' */
  size?: MenuSize
}

function ContextMenuRoot(props: ContextMenuProps) {
  const rest = omit(props, 'size')

  return (
    <MenuSizeContext value={{ size: () => props.size ?? 'medium' }}>
      <KContextMenu {...rest} />
    </MenuSizeContext>
  )
}

function ContextMenuContent(props: ComponentProps<typeof KContextMenu.Content>) {
  const rest = omit(props, 'class', 'onOpenAutoFocus')

  return (
    <KContextMenu.Portal>
      <KContextMenu.Content
        {...rest}
        onOpenAutoFocus={(event) => {
          props.onOpenAutoFocus?.(event)
          skipContentFocus(event)
        }}
        class={[surface(), panel, props.class]}
      />
    </KContextMenu.Portal>
  )
}

export const ContextMenu = Object.assign(ContextMenuRoot, {
  Trigger: KContextMenu.Trigger,
  Content: ContextMenuContent,
  Item: DropdownMenu.Item,
  CheckboxItem: DropdownMenu.CheckboxItem,
  RadioGroup: DropdownMenu.RadioGroup,
  RadioItem: DropdownMenu.RadioItem,
  Group: DropdownMenu.Group,
  GroupLabel: DropdownMenu.GroupLabel,
  Separator: DropdownMenu.Separator,
  Sub: DropdownMenu.Sub,
  SubTrigger: DropdownMenu.SubTrigger,
  SubContent: DropdownMenu.SubContent
})
