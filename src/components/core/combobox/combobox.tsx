import { Combobox as KCombobox } from '@kobalte/core/combobox'
import type { ComboboxRootProps } from '@kobalte/core/combobox'
import type { JSX } from '@solidjs/web'
import { omit, useContext } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import IconChevronDown from '~icons/keyline-icons/chevron-down'
import { Icon } from '#/components/extra/icon'
import { control, field, surface } from '#/styles/utils.css.ts'
import { listbox, listPanel } from '../select/select.css.ts'
import { SelectItem, SelectSection } from '../select/select.tsx'
import { box, input } from '../text-field/text-field.css.ts'
import {
  FieldContext,
  FieldDescription,
  FieldErrorMessage,
  fieldSize,
  glyphUnits
} from '../text-field/text-field.tsx'
import type { TextFieldSize, TextFieldVariant } from '../text-field/text-field.tsx'
import { toggle } from './combobox.css.ts'

export type ComboboxSize = TextFieldSize
export type ComboboxVariant = TextFieldVariant

/**
 * A text input that filters a list of options as you type, on Kobalte's Combobox
 * (`https://kobalte.dev/docs/core/components/combobox`) with the look of Reshaped's
 * Autocomplete (`https://www.reshaped.so/docs/components/autocomplete`): the box is
 * a text field's, the list a floating panel of menu rows. Kobalte keeps its options
 * model: `options`, `optionValue`, `optionTextValue`, `optionLabel` (the text the
 * input shows for the chosen option), `optionDisabled`, `optionGroupChildren`, and an
 * `itemComponent` that renders `Combobox.Item` (and `sectionComponent`,
 * `Combobox.Section`); `defaultFilter` is `contains` unless set. State is Kobalte's: `value`,
 * `defaultValue`, `onChange(option)`, `onInputChange(text)`, `open`, `onOpenChange`,
 * `triggerMode`, `validationState`, `disabled`, `readOnly`, `required`, `name`. Size
 * and variant are set once on the root. Typing filters and opens the list, a polite
 * live region announces how many options match, the up and down arrows move through
 * them (Home and End from the input), `Enter` picks, and `Escape` closes the list.
 * Anatomy: `Combobox.Label`, `.Control` (the box, holding `.Input` and `.Trigger`),
 * `.Description`, `.ErrorMessage`, `.Content` (renders its own portal and list),
 * `.Item`, `.Section`.
 */
export type ComboboxProps<Option, OptGroup = never> = ComboboxRootProps<Option, OptGroup> & {
  class?: string
  children?: JSX.Element
  /** Height and type size; a combobox and a Button of one size are one height. @default 'medium' */
  size?: ComboboxSize
  /** `headless` draws no box, for a combobox inside a surface that supplies one. @default 'outline' */
  variant?: ComboboxVariant
}

type Translations = {
  focusAnnouncement: (optionText: string, isSelected: boolean) => string
  countAnnouncement: (optionCount: number) => string
  selectedAnnouncement: (optionText: string) => string
  triggerLabel: string
  listboxLabel: string
}

/**
 * Kobalte's English strings, with the count announcement completed: its own
 * `countAnnouncement` returns text for one option only, so a list of two or more
 * (or none) announces nothing. Kobalte types that function as returning the one
 * string too, so the merged strings are cast to its type.
 */
const translations: Translations = {
  focusAnnouncement: (optionText, isSelected) => `${optionText}${isSelected ? ', selected' : ''}`,
  countAnnouncement: (count) => {
    if (count === 0) return 'no options available'
    return count === 1 ? 'one option available' : `${count} options available`
  },
  selectedAnnouncement: (optionText) => `${optionText}, selected`,
  triggerLabel: 'Show suggestions',
  listboxLabel: 'Suggestions'
}

function ComboboxRoot<Option, OptGroup = never>(props: ComboboxProps<Option, OptGroup>) {
  const rest = omit(props, 'size', 'variant', 'class')
  const size = () => props.size ?? 'medium'

  return (
    <FieldContext value={{ size, variant: () => props.variant ?? 'outline' }}>
      <KCombobox<Option, OptGroup>
        defaultFilter='contains'
        sameWidth={false}
        {...(rest as ComboboxRootProps<Option, OptGroup>)}
        translations={
          { ...translations, ...props.translations } as ComboboxRootProps<Option>['translations']
        }
        class={[field.root[fieldSize(size())], props.class]}
      />
    </FieldContext>
  )
}

function ComboboxLabel(props: ComponentProps<typeof KCombobox.Label>) {
  const context = useContext(FieldContext)
  const rest = omit(props, 'class')

  return <KCombobox.Label {...rest} class={[field.label[fieldSize(context.size())], props.class]} />
}

/**
 * The box that draws the field; `class` and `style` land on it. Put a glyph or a
 * slot before the input as a child, and the input and trigger inside it.
 */
function ComboboxControl<Option = unknown>(
  props: ComponentProps<typeof KCombobox.Control<Option>>
) {
  const context = useContext(FieldContext)
  const rest = omit(props, 'class')

  return (
    <KCombobox.Control<Option>
      {...rest}
      class={[control({ size: context.size(), variant: context.variant() }), box, props.class]}
    />
  )
}

function ComboboxInput(props: ComponentProps<typeof KCombobox.Input>) {
  const rest = omit(props, 'class')

  return <KCombobox.Input {...rest} class={[input, props.class]} />
}

/** The button at the end of the box; without children it shows a down chevron. */
function ComboboxTrigger(props: ComponentProps<typeof KCombobox.Trigger>) {
  const context = useContext(FieldContext)
  const rest = omit(props, 'class', 'children')

  return (
    <KCombobox.Trigger {...rest} class={[toggle, props.class]}>
      {props.children ?? (
        <KCombobox.Icon>
          <Icon svg={IconChevronDown} size={glyphUnits[context.size()]} autoWidth />
        </KCombobox.Icon>
      )}
    </KCombobox.Trigger>
  )
}

/** The list panel renders its own portal and the list; `class` styles the panel. */
export type ComboboxContentProps = Omit<ComponentProps<typeof KCombobox.Content>, 'children'>

function ComboboxContent(props: ComboboxContentProps) {
  const rest = omit(props, 'class')

  return (
    <KCombobox.Portal>
      <KCombobox.Content {...rest} class={[surface(), listPanel, props.class]}>
        <KCombobox.Listbox class={listbox} />
      </KCombobox.Content>
    </KCombobox.Portal>
  )
}

export const Combobox = Object.assign(ComboboxRoot, {
  Label: ComboboxLabel,
  Control: ComboboxControl,
  Input: ComboboxInput,
  Trigger: ComboboxTrigger,
  Description: FieldDescription,
  ErrorMessage: FieldErrorMessage,
  Content: ComboboxContent,
  Item: SelectItem,
  Section: SelectSection
})
