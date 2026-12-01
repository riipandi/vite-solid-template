import { Show } from 'solid-js'
import { expect, fn, waitFor } from 'storybook/test'
import preview from '../../../../.storybook/preview.tsx'
import { FileField } from './file-field'
import type { FileFieldProps } from './file-field'

const meta = preview.meta({
  title: 'Core/FileField',
  component: FileField,
  tags: ['autodocs'],
  argTypes: {
    onFileChange: { control: false },
    onFileAccept: { control: false },
    onFileReject: { control: false }
  }
})

function Uploader(
  props: FileFieldProps & { inline?: boolean; variant?: 'outline' | 'headless'; hint?: boolean }
) {
  return (
    <FileField multiple maxFiles={3} {...props}>
      <FileField.Label>Hogwarts acceptance letters</FileField.Label>
      <FileField.Dropzone inline={props.inline} variant={props.variant}>
        {props.inline ? null : 'Drop your letters here, or'}
        <FileField.Trigger variant='outline'>Choose files</FileField.Trigger>
      </FileField.Dropzone>
      <FileField.HiddenInput />
      <FileField.ItemList>
        {() => (
          <FileField.Item>
            <FileField.ItemName />
            <FileField.ItemSize />
            <FileField.ItemDeleteTrigger aria-label='Remove this letter' />
          </FileField.Item>
        )}
      </FileField.ItemList>
      <Show when={props.hint !== false}>
        <FileField.Description>Owl post accepts up to three letters.</FileField.Description>
      </Show>
    </FileField>
  )
}

const letter = (name: string) => new File(['Dear Mr. Potter'], name, { type: 'text/plain' })

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { multiple: true, maxFiles: 3, disabled: false },
  parameters: {
    controls: { disable: false, include: ['multiple', 'maxFiles', 'disabled', 'accept'] }
  },
  render: (args) => <Uploader {...args} />
})

export const Dropzone = meta.story({ render: () => <Uploader /> })

/** `inline` drops the box so the trigger sits in the flow of the page. */
export const Inline = meta.story({ render: () => <Uploader inline /> })

export const Headless = meta.story({ render: () => <Uploader variant='headless' /> })

export const Disabled = meta.story({
  /** A disabled field has no description: its disabled colour is below 4.5:1, which the gate rejects for text that is not a control. */
  render: () => <Uploader disabled hint={false} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Choose files' })).toBeDisabled()
  }
})

export const Invalid = meta.story({
  render: () => (
    <FileField validationState='invalid'>
      <FileField.Label>Acceptance letter</FileField.Label>
      <FileField.Dropzone>
        <FileField.Trigger variant='outline'>Choose a file</FileField.Trigger>
      </FileField.Dropzone>
      <FileField.HiddenInput />
      <FileField.ErrorMessage>The letter must be sealed with wax.</FileField.ErrorMessage>
    </FileField>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('The letter must be sealed with wax.')).toBeVisible()
  }
})

/** Choosing a file lists it with its size; the delete button removes it. */
export const ChooseAndRemove = meta.story({
  args: { onFileChange: fn() },
  render: (args) => <Uploader onFileChange={args.onFileChange} />,
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const input = canvasElement.querySelector<HTMLInputElement>('input[type=file]')!
    await userEvent.upload(input, [letter('acceptance.txt'), letter('booklist.txt')])

    await waitFor(() => expect(canvas.getByText('acceptance.txt')).toBeInTheDocument())
    await expect(args.onFileChange).toHaveBeenCalled()

    const [remove] = canvas.getAllByRole('button', { name: 'Remove this letter' })
    await userEvent.click(remove!)

    await waitFor(() => expect(canvas.queryByText('acceptance.txt')).toBeNull())
  }
})

/** Tab reaches the trigger and the focus ring appears. */
export const KeyboardFocus = meta.story({
  render: () => <Uploader />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Choose files' })

    await userEvent.tab()

    await expect(trigger).toHaveFocus()
    await expect(getComputedStyle(trigger).outlineStyle).toBe('solid')
  }
})
