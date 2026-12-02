import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush, For } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { Accordion } from './accordion'
import type { AccordionProps } from './accordion'

const books = [
  ['angels', 'Angels & Demons', 'A symbologist races the Illuminati through Rome.'],
  ['code', 'The Da Vinci Code', 'A cryptex hides the path to the Holy Grail.'],
  ['inferno', 'Inferno', 'A plague is hidden in Florence.']
] as const

function Shelf(props: Partial<AccordionProps>) {
  return (
    <Accordion {...(props as AccordionProps)}>
      <For each={books}>
        {([value, title, text]) => (
          <Accordion.Item value={value}>
            <Accordion.Header>
              <Accordion.Trigger>{title}</Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content>{text}</Accordion.Content>
          </Accordion.Item>
        )}
      </For>
    </Accordion>
  )
}

describe('Accordion Component', () => {
  test('headings hold triggers that open their content, one at a time by default', async () => {
    const onChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole, getAllByRole, queryByText } = render(() => (
          <Shelf collapsible onChange={onChange} />
        ))
        const angels = getByRole('button', { name: 'Angels & Demons' })
        const code = getByRole('button', { name: 'The Da Vinci Code' })

        expect(getAllByRole('heading', { level: 3 })).toHaveLength(3)
        expect(angels).toHaveAttribute('aria-expanded', 'false')

        await userEvent.click(angels)
        expect(onChange).toHaveBeenLastCalledWith(['angels'])
        expect(queryByText(books[0][2])).toBeInTheDocument()

        await userEvent.click(code)
        expect(angels).toHaveAttribute('aria-expanded', 'false')
        expect(code).toHaveAttribute('aria-expanded', 'true')

        await userEvent.click(code)
        expect(code).toHaveAttribute('aria-expanded', 'false')
      },
      { scenario: 'accordion-click' }
    )

    expectNoDiagnostics(artifact)
  })

  test('multiple lets several items stay open', async () => {
    const { getByRole } = render(() => <Shelf multiple />)

    await userEvent.click(getByRole('button', { name: 'Angels & Demons' }))
    await userEvent.click(getByRole('button', { name: 'Inferno' }))

    expect(getByRole('button', { name: 'Angels & Demons' })).toHaveAttribute(
      'aria-expanded',
      'true'
    )
    expect(getByRole('button', { name: 'Inferno' })).toHaveAttribute('aria-expanded', 'true')
  })

  test('Space and Enter toggle the focused trigger and the arrow keys, Home, and End move focus', async () => {
    const { getByRole } = render(() => <Shelf collapsible />)
    const [angels, code, inferno] = ['Angels & Demons', 'The Da Vinci Code', 'Inferno'].map(
      (name) => getByRole('button', { name })
    )

    await userEvent.tab()
    expect(angels).toHaveFocus()
    await userEvent.keyboard(' ')
    expect(angels).toHaveAttribute('aria-expanded', 'true')

    await userEvent.keyboard('{ArrowDown}')
    expect(code).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    expect(code).toHaveAttribute('aria-expanded', 'true')

    await userEvent.keyboard('{End}')
    expect(inferno).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    expect(code).toHaveFocus()
    await userEvent.keyboard('{Home}')
    expect(angels).toHaveFocus()
  })

  test('the chevron turns while its item is open and can sit before the title', async () => {
    const { getByRole, unmount } = render(() => <Shelf defaultValue={['code']} />)
    const chevron = (name: string) =>
      getByRole('button', { name }).querySelector('svg')!.parentElement!

    await expect
      .poll(() => getComputedStyle(chevron('The Da Vinci Code')).transform)
      .not.toBe('none')
    expect(getComputedStyle(chevron('Inferno')).transform).toBe('none')
    unmount()

    const start = render(() => <Shelf iconPosition='start' />)
    const trigger = start.getByRole('button', { name: 'Inferno' })

    expect(trigger.firstElementChild!.querySelector('svg')).toBeNull()
    expect(getComputedStyle(trigger).flexDirection).toBe('row-reverse')
  })

  test('a controlled value shows without a diagnostic and a disabled item stays shut', async () => {
    const { artifact } = await captureArtifact(
      async () => {
        const [value, setValue] = createSignal<string[]>([])
        const { getByRole, queryByText } = render(() => (
          <Accordion value={value()} onChange={setValue}>
            <Accordion.Item value='a' disabled>
              <Accordion.Header>
                <Accordion.Trigger>Sealed</Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content>Never seen.</Accordion.Content>
            </Accordion.Item>
            <Accordion.Item value='b'>
              <Accordion.Header>
                <Accordion.Trigger>Open</Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content>Seen.</Accordion.Content>
            </Accordion.Item>
          </Accordion>
        ))

        expect(getByRole('button', { name: 'Sealed' })).toBeDisabled()
        setValue(['b'])
        flush()
        expect(queryByText('Seen.')).toBeInTheDocument()
        expect(queryByText('Never seen.')).toBeNull()
      },
      { scenario: 'accordion-controlled' }
    )

    expectNoDiagnostics(artifact)
  })
})
