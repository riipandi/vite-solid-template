import { FileField as KFileField } from '@kobalte/core/file-field'
import { omit } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import IconX from '~icons/keyline-icons/x'
import { Button } from '#/components/core/button'
import type { ButtonProps } from '#/components/core/button'
import { field } from '#/styles/utils.css.ts'
import { dropzone, item, list, name, preview, size } from './file-field.css.ts'

/**
 * A file picker with a drop zone and a list of the chosen files, on Kobalte's
 * FileField (`https://kobalte.dev/docs/core/components/file-field`) with the drop
 * zone look of Reshaped's FileUpload
 * (`https://www.reshaped.so/docs/components/file-upload`). Kobalte owns the
 * selection: `multiple`, `maxFiles`, `accept`, `maxFileSize`, `onFileChange`,
 * and the rest. Anatomy: `FileField.Label`, `.Dropzone` with a `.Trigger` in it,
 * `.HiddenInput`, `.ItemList` with `.Item` rows, `.Description`, `.ErrorMessage`.
 */
export type FileFieldProps = ComponentProps<typeof KFileField>

function FileFieldRoot(props: FileFieldProps) {
  const rest = omit(props, 'class')

  return <KFileField {...rest} class={[field.root.medium, props.class]} />
}

function FileFieldLabel(props: ComponentProps<typeof KFileField.Label>) {
  const rest = omit(props, 'class')

  return <KFileField.Label {...rest} class={[field.label.medium, props.class]} />
}

function FileFieldHiddenInput(props: ComponentProps<typeof KFileField.HiddenInput>) {
  return <KFileField.HiddenInput {...props} />
}

function FileFieldDescription(props: ComponentProps<typeof KFileField.Description>) {
  const rest = omit(props, 'class')

  return <KFileField.Description {...rest} class={[field.description.medium, props.class]} />
}

function FileFieldErrorMessage(props: ComponentProps<typeof KFileField.ErrorMessage>) {
  const rest = omit(props, 'class')

  return <KFileField.ErrorMessage {...rest} class={[field.errorMessage.medium, props.class]} />
}

/**
 * The area that takes dropped files and, on a click, opens the file dialog.
 * The nested `Trigger` is the keyboard stop; the dropzone itself stays a plain
 * drop region.
 */
export type FileFieldDropzoneProps = ComponentProps<typeof KFileField.Dropzone> & {
  /** `headless` draws no box, for a custom trigger. @default 'outline' */
  variant?: 'outline' | 'headless'
  /** Take only the room of the trigger, with no box. */
  inline?: boolean
}

function FileFieldDropzone(props: FileFieldDropzoneProps) {
  const rest = omit(props, 'variant', 'inline', 'class')

  return (
    <KFileField.Dropzone
      {...rest}
      class={[dropzone({ variant: props.variant, inline: props.inline }), props.class]}
    />
  )
}

/** A Button that opens the file dialog; it takes every Button prop. */
export type FileFieldTriggerProps = Omit<ButtonProps, 'href'>

function FileFieldTrigger(props: FileFieldTriggerProps) {
  return <KFileField.Trigger as={Button} {...props} />
}

function FileFieldItemList(props: ComponentProps<typeof KFileField.ItemList>) {
  const rest = omit(props, 'class')

  return <KFileField.ItemList {...rest} class={[list, props.class]} />
}

function FileFieldItem(props: ComponentProps<typeof KFileField.Item>) {
  const rest = omit(props, 'class')

  return <KFileField.Item {...rest} class={[item, props.class]} />
}

function FileFieldItemPreviewImage(props: ComponentProps<typeof KFileField.ItemPreviewImage>) {
  const rest = omit(props, 'class')

  return <KFileField.ItemPreviewImage alt='' {...rest} class={[preview, props.class]} />
}

function FileFieldItemName(props: ComponentProps<typeof KFileField.ItemName>) {
  const rest = omit(props, 'class')

  return <KFileField.ItemName {...rest} class={[name, props.class]} />
}

function FileFieldItemSize(props: ComponentProps<typeof KFileField.ItemSize>) {
  const rest = omit(props, 'class')

  return <KFileField.ItemSize {...rest} class={[size, props.class]} />
}

/** An icon-only ghost Button that removes the file from the list; it needs an `aria-label`. */
export type FileFieldItemDeleteTriggerProps = Omit<ButtonProps, 'icon' | 'href'> & {
  'aria-label': string
}

function FileFieldItemDeleteTrigger(props: FileFieldItemDeleteTriggerProps) {
  return (
    <KFileField.ItemDeleteTrigger
      as={Button}
      variant='ghost'
      size='small'
      icon={IconX}
      {...props}
    />
  )
}

export const FileField = Object.assign(FileFieldRoot, {
  Label: FileFieldLabel,
  Dropzone: FileFieldDropzone,
  Trigger: FileFieldTrigger,
  HiddenInput: FileFieldHiddenInput,
  ItemList: FileFieldItemList,
  Item: FileFieldItem,
  ItemPreviewImage: FileFieldItemPreviewImage,
  ItemName: FileFieldItemName,
  ItemSize: FileFieldItemSize,
  ItemDeleteTrigger: FileFieldItemDeleteTrigger,
  Description: FileFieldDescription,
  ErrorMessage: FileFieldErrorMessage
})
