import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { fireEvent, render } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { FileField } from './file-field'

function Uploader(props: Parameters<typeof FileField>[0] & { inline?: boolean }) {
  return (
    <FileField multiple maxFiles={3} {...props}>
      <FileField.Label>Hogwarts letters</FileField.Label>
      <FileField.Dropzone inline={props.inline}>
        Drop your letters here
        <FileField.Trigger>Choose files</FileField.Trigger>
      </FileField.Dropzone>
      <FileField.HiddenInput />
      <FileField.ItemList>
        {() => (
          <FileField.Item>
            <FileField.ItemName />
            <FileField.ItemSize />
            <FileField.ItemDeleteTrigger aria-label='Remove letter' />
          </FileField.Item>
        )}
      </FileField.ItemList>
      <FileField.Description>Owl post only.</FileField.Description>
    </FileField>
  )
}

const letter = (name: string) => new File(['Dear Harry'], name, { type: 'text/plain' })

describe('FileField Component', () => {
  test('is a labelled group with a hidden file input and one trigger button', () => {
    const { getByRole, getByLabelText } = render(() => <Uploader />)

    expect(getByLabelText('Hogwarts letters')).toHaveAttribute('type', 'file')
    expect(getByRole('button', { name: 'Choose files' })).toBeInTheDocument()
  })

  test('the dropzone is not a second button around the trigger', () => {
    const { getAllByRole, container } = render(() => <Uploader />)

    expect(getAllByRole('button')).toHaveLength(1)
    const zone = container.querySelector('[role=group] [role=group]')!
    expect(zone).not.toHaveAttribute('tabindex')
    expect(zone).toHaveAttribute('role', 'group')
  })

  test('a chosen file shows in the list and can be removed, without a diagnostic', async () => {
    const onFileChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { container, getByText, queryByText, getByRole } = render(() => (
          <Uploader onFileChange={onFileChange} />
        ))
        const input = container.querySelector('input[type=file]')!

        fireEvent.change(input, { target: { files: [letter('acceptance.txt')] } })
        flush()
        expect(getByText('acceptance.txt')).toBeInTheDocument()
        expect(onFileChange).toHaveBeenCalled()

        await userEvent.click(getByRole('button', { name: 'Remove letter' }))
        flush()
        expect(queryByText('acceptance.txt')).toBeNull()
      },
      { scenario: 'file-field-select-remove' }
    )

    expectNoDiagnostics(artifact)
  })

  test('draws a dashed drop zone, none when inline, and dims it when disabled', () => {
    const { container } = render(() => (
      <>
        <Uploader />
        <Uploader inline />
        <Uploader disabled />
      </>
    ))
    const [outline, inline, disabled] = Array.from(
      container.querySelectorAll('[role=group] [role=group]')
    )

    expect(getComputedStyle(outline!).borderTopStyle).toBe('dashed')
    expect(getComputedStyle(inline!).borderTopStyle).toBe('none')
    expect(getComputedStyle(disabled!).opacity).toBe('0.4')
  })
})
