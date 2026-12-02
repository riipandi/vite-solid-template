import { Select as KSelect } from '@kobalte/core/select'
import type { SelectRootProps, SelectValueProps } from '@kobalte/core/select'
import type { JSX } from '@solidjs/web'
import { createContext, omit, Show, useContext } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import IconCheck from '~icons/keyline-icons/check'
import IconChevronsUpDown from '~icons/keyline-icons/chevrons-up-down'
import { Icon } from '#/components/extra/icon'
import type { IconGlyph } from '#/components/extra/icon'
import type { ControlSize } from '#/styles/types.ts'
import { control, field, menuItem, surface } from '#/styles/utils.css.ts'
import type { MenuItemVariants } from '#/styles/utils.css.ts'
import { itemAdornment, itemLabel } from '../dropdown-menu/dropdown-menu.css.ts'
import { adornment } from '../text-field/text-field.css.ts'
import {
  FieldContext,
  FieldDescription,
  FieldErrorMessage,
  fieldSize,
  glyphUnits
} from '../text-field/text-field.tsx'
import type { TextFieldVariant } from '../text-field/text-field.tsx'
import { chevron, indicator, listbox, listPanel, section, trigger, value } from './select.css.ts'

export type SelectSize = ControlSize
export type SelectVariant = TextFieldVariant

type OptionText = (option: unknown) => string

/** What the trigger needs from the root to print an option: Kobalte's `optionTextValue` rule. */
const OptionTextContext = createContext<OptionText>(String)

/** Reads a Kobalte option accessor: a key of the option, or a function of it. */
function read(accessor: unknown, option: unknown) {
  if (typeof accessor === 'function') return accessor(option)
  if (typeof accessor === 'string' && typeof option === 'object' && option !== null) {
    return Reflect.get(option, accessor)
  }
  return undefined
}

/** A row's size follows the control's: one step per control size, the two largest sharing one. */
export const rowSize = (size: ControlSize): NonNullable<MenuItemVariants['size']> =>
  size === 'small' || size === 'medium' ? size : 'large'

/** Glyph size in units per row size, as the menu rows. */
const rowGlyphUnits = { small: 3.5, medium: 4, large: 5 } as const

/**
 * A button that opens a list of options and shows the chosen one, on Kobalte's
 * Select (`https://kobalte.dev/docs/core/components/select`) with the look of
 * Reshaped's Select (`https://www.reshaped.so/docs/components/select`): the
 * trigger is the same box as a text field, the list is a floating panel, and the
 * rows are the menu rows. Kobalte keeps its options model: `options`,
 * `optionValue`, `optionTextValue`, `optionDisabled`, `optionGroupChildren`, and
 * an `itemComponent` that renders `Select.Item` (and `sectionComponent`,
 * `Select.Section`). State is Kobalte's too: `value`, `defaultValue`,
 * `onChange(option)` (a list with `multiple`), `open`, `onOpenChange`,
 * `placeholder`, `validationState`, `disabled`, `readOnly`, `required`, `name`. Size and
 * variant are set once on the root. `Enter`, `Space`, and the up and down arrows open
 * the list, the arrows, Home, End, and typeahead move in it, `Enter` picks, and
 * `Escape` closes it and gives focus back to the trigger. Anatomy:
 * `Select.Label`, `.Trigger`, `.Description`, `.ErrorMessage`, `.Content` (renders
 * its own portal and list), `.Item`, `.Section`, and `.HiddenSelect` for a form.
 */
export type SelectProps<Option, OptGroup = never> = SelectRootProps<Option, OptGroup> & {
  class?: string
  children?: JSX.Element
  /** Height and type size; a select and a Button of one size are one height. @default 'medium' */
  size?: SelectSize
  /** `headless` draws no box, for a select inside a surface that supplies one. @default 'outline' */
  variant?: SelectVariant
}

function SelectRoot<Option, OptGroup = never>(props: SelectProps<Option, OptGroup>) {
  const rest = omit(props, 'size', 'variant', 'class')
  const size = () => props.size ?? 'medium'
  const textOf: OptionText = (option) => {
    const text = read(props.optionTextValue, option) ?? read(props.optionValue, option)
    return String(text ?? option)
  }

  return (
    <FieldContext value={{ size, variant: () => props.variant ?? 'outline' }}>
      <OptionTextContext value={textOf}>
        <KSelect<Option, OptGroup>
          sameWidth={false}
          {...(rest as SelectRootProps<Option, OptGroup>)}
          class={[field.root[fieldSize(size())], props.class]}
        />
      </OptionTextContext>
    </FieldContext>
  )
}

function SelectLabel(props: ComponentProps<typeof KSelect.Label>) {
  const context = useContext(FieldContext)
  const rest = omit(props, 'class')

  return <KSelect.Label {...rest} class={[field.label[fieldSize(context.size())], props.class]} />
}

/**
 * The trigger draws the box and holds the value and the chevron. Its children,
 * if given, are Kobalte's render prop for the value (`selectedOption()`,
 * `selectedOptions()`); without them the value is the chosen option's text, with
 * a `multiple` selection joined by commas. `class` and `style` land on the box.
 */
export type SelectTriggerProps<Option> = Omit<
  ComponentProps<typeof KSelect.Trigger>,
  'children'
> & {
  /** Glyph at the start. */
  icon?: IconGlyph
  /** Element at the start, used when there is no `icon`. */
  startSlot?: JSX.Element
  children?: SelectValueProps<Option>['children']
}

function SelectTrigger<Option = unknown>(props: SelectTriggerProps<Option>) {
  const context = useContext(FieldContext)
  const textOf = useContext(OptionTextContext)
  const rest = omit(props, 'icon', 'startSlot', 'children', 'class')

  return (
    <KSelect.Trigger
      {...rest}
      class={[control({ size: context.size(), variant: context.variant() }), trigger, props.class]}
    >
      <Show when={props.icon}>
        {(glyph) => (
          <Icon svg={glyph()} size={glyphUnits[context.size()]} autoWidth class={adornment} />
        )}
      </Show>
      <Show when={!props.icon && props.startSlot}>
        <div class={adornment}>{props.startSlot}</div>
      </Show>
      <KSelect.Value<Option> class={value}>
        {props.children ?? ((state) => state.selectedOptions().map(textOf).join(', '))}
      </KSelect.Value>
      <KSelect.Icon class={chevron}>
        <Icon svg={IconChevronsUpDown} size={glyphUnits[context.size()]} autoWidth />
      </KSelect.Icon>
    </KSelect.Trigger>
  )
}

/** The list panel renders its own portal and the list; `class` styles the panel. */
export type SelectContentProps = Omit<ComponentProps<typeof KSelect.Content>, 'children'>

function SelectContent(props: SelectContentProps) {
  const rest = omit(props, 'class')

  return (
    <KSelect.Portal>
      <KSelect.Content {...rest} class={[surface(), listPanel, props.class]}>
        <KSelect.Listbox class={listbox} />
      </KSelect.Content>
    </KSelect.Portal>
  )
}

/**
 * An option, for `itemComponent`: pass Kobalte's `item` and the label as
 * children. A check marks the chosen option at the end of the row. The same row
 * serves the combobox, since Kobalte's two lists share their item.
 */
export type SelectItemProps = Omit<ComponentProps<typeof KSelect.Item>, 'children'> & {
  children?: JSX.Element
  /** Glyph at the start. */
  icon?: IconGlyph
  /** Element at the start, used when there is no `icon`. */
  startSlot?: JSX.Element
  /** Element at the end, before the check. */
  endSlot?: JSX.Element
}

export function SelectItem(props: SelectItemProps) {
  const context = useContext(FieldContext)
  const rest = omit(props, 'icon', 'startSlot', 'endSlot', 'children', 'class')
  const size = () => rowSize(context.size())

  return (
    <KSelect.Item
      {...rest}
      item={props.item}
      class={[menuItem({ size: size(), color: 'neutral' }), props.class]}
    >
      <Show when={props.icon}>
        {(glyph) => (
          <Icon svg={glyph()} size={rowGlyphUnits[size()]} autoWidth class={itemAdornment} />
        )}
      </Show>
      <Show when={!props.icon && props.startSlot}>
        <div class={itemAdornment}>{props.startSlot}</div>
      </Show>
      <KSelect.ItemLabel class={itemLabel}>{props.children}</KSelect.ItemLabel>
      <Show when={props.endSlot}>
        <div class={itemAdornment}>{props.endSlot}</div>
      </Show>
      <KSelect.ItemIndicator class={indicator}>
        <Icon svg={IconCheck} size={rowGlyphUnits[size()]} autoWidth />
      </KSelect.ItemIndicator>
    </KSelect.Item>
  )
}

/** A group's label, for `sectionComponent`. */
export function SelectSection(props: ComponentProps<typeof KSelect.Section>) {
  const rest = omit(props, 'class')

  return <KSelect.Section {...rest} class={[section, props.class]} />
}

export const Select = Object.assign(SelectRoot, {
  Label: SelectLabel,
  Trigger: SelectTrigger,
  Description: FieldDescription,
  ErrorMessage: FieldErrorMessage,
  Content: SelectContent,
  Item: SelectItem,
  Section: SelectSection,
  HiddenSelect: KSelect.HiddenSelect
})
