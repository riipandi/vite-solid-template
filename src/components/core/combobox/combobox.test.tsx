import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, For } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { colors, shadow } from '#/styles/colors.css.ts'
import { Button } from '../button'
import { Combobox } from './combobox'
import type { ComboboxProps } from './combobox'

const sizes = ['small', 'medium', 'large', 'xlarge'] as const

const characters = [
  'Robert Langdon',
  'Sophie Neveu',
  'Leigh Teabing',
  'Katherine Solomon',
  'Vittoria Vetra'
]

function Characters(
  props: Pick<
    ComboboxProps<string>,
    'size' | 'variant' | 'disabled' | 'onChange' | 'onInputChange' | 'triggerMode'
  > & { invalid?: boolean; value?: string | null; defaultValue?: string }
) {
  return (
    <Combobox<string>
      options={characters}
      placeholder='Search a character'
      itemComponent={(item) => <Combobox.Item item={item.item}>{item.item.rawValue}</Combobox.Item>}
      size={props.size}
      variant={props.variant}
      disabled={props.disabled}
      defaultValue={props.defaultValue}
      value={props.value}
      triggerMode={props.triggerMode}
      onChange={props.onChange as (value: string | null) => void}
      onInputChange={props.onInputChange}
      validationState={props.invalid ? 'invalid' : 'valid'}
    >
      <Combobox.Label>Character</Combobox.Label>
      <Combobox.Control>
        <Combobox.Input />
        <Combobox.Trigger />
      </Combobox.Control>
      <Combobox.Description>From The Da Vinci Code.</Combobox.Description>
      <Combobox.ErrorMessage>Pick someone from the Louvre.</Combobox.ErrorMessage>
      <Combobox.Content />
    </Combobox>
  )
}

const listbox = () => page.getByRole('listbox')
const option = (name: string) => page.getByRole('option', { name })
const announced = () =>
  Array.from(document.querySelectorAll('[data-live-announcer] [role="log"], [data-live-announcer]'))
    .map((element) => element.textContent)
    .join(' ')

/** The value a token resolves to as a computed style, for a property. */
function resolved(property: 'backgroundColor' | 'boxShadow' | 'color', token: string) {
  const probe = document.createElement('div')
  probe.style[property] = token
  document.body.append(probe)
  const value = getComputedStyle(probe)[property]
  probe.remove()
  return value
}

describe('Combobox Component', () => {
  test('the input is a combobox named by the label and described, and props do not leak', async () => {
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole } = render(() => <Characters />)
        const input = getByRole('combobox', { name: /Character/ })

        expect(input).toHaveAccessibleDescription('From The Da Vinci Code.')
        expect(input).toHaveAttribute('placeholder', 'Search a character')
        expect(input).toHaveAttribute('aria-expanded', 'false')
        for (const attribute of ['size', 'variant', 'options', 'triggermode']) {
          expect(input).not.toHaveAttribute(attribute)
        }
      },
      { scenario: 'combobox-closed' }
    )

    expectNoDiagnostics(artifact, { allow: ['EFFECT_WRITES_OWN_SOURCE'] })
  })

  test('typing filters the options, announces how many match, and ArrowDown then Enter picks one', async () => {
    const onChange = vi.fn()
    const onInputChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole } = render(() => (
          <Characters onChange={onChange} onInputChange={onInputChange} />
        ))
        const input = getByRole('combobox', { name: /Character/ })

        await userEvent.click(input)
        await userEvent.keyboard('so')
        await listbox().findElement()
        expect(onInputChange).toHaveBeenLastCalledWith('so')
        expect(
          page
            .getByRole('option')
            .elements()
            .map((element) => element.textContent)
        ).toEqual(['Sophie Neveu', 'Katherine Solomon'])
        await expect.poll(announced).toContain('2 options available')
        expect(input).toHaveFocus()
        expect(input).toHaveAttribute('aria-expanded', 'true')

        await userEvent.keyboard('{ArrowDown}')
        await expect.element(option('Sophie Neveu')).toHaveAttribute('data-highlighted')
        expect(input).toHaveFocus()
        await userEvent.keyboard('{ArrowDown}{Enter}')

        expect(onChange).toHaveBeenLastCalledWith('Katherine Solomon')
        await expect.poll(() => listbox().query()).toBeNull()
        expect(input).toHaveValue('Katherine Solomon')
        expect(input).toHaveFocus()
      },
      { scenario: 'combobox-filter-pick' }
    )

    expectNoDiagnostics(artifact, { allow: ['EFFECT_WRITES_OWN_SOURCE'] })
  })

  test('a query with one match announces it, and none closes the list', async () => {
    const { getByRole } = render(() => <Characters />)
    const input = getByRole('combobox', { name: /Character/ })

    await userEvent.click(input)
    await userEvent.keyboard('vitt')
    await expect.element(option('Vittoria Vetra')).toBeInTheDocument()
    await expect.poll(announced).toContain('one option available')

    await userEvent.keyboard('zzz')
    await expect.poll(() => listbox().query()).toBeNull()
  })

  test('the trigger opens the whole list, and Home and End move the highlight, and Escape closes', async () => {
    const { getByRole } = render(() => <Characters />)
    const input = getByRole('combobox', { name: /Character/ })

    await userEvent.click(page.getByRole('button', { name: /Show suggestions/ }))
    await listbox().findElement()
    expect(page.getByRole('option').elements()).toHaveLength(characters.length)

    await userEvent.keyboard('{End}')
    await expect.element(option('Vittoria Vetra')).toHaveAttribute('data-highlighted')
    await userEvent.keyboard('{Home}')
    await expect.element(option('Robert Langdon')).toHaveAttribute('data-highlighted')

    await userEvent.keyboard('{Escape}')
    await expect.poll(() => listbox().query()).toBeNull()
    expect(input).toHaveFocus()
  })

  test('a click on an option picks it and the chosen option is selected in the list', async () => {
    const onChange = vi.fn()
    const { getByRole } = render(() => <Characters onChange={onChange} />)
    const input = getByRole('combobox', { name: /Character/ })

    await userEvent.click(page.getByRole('button', { name: /Show suggestions/ }))
    await userEvent.click(await option('Leigh Teabing').findElement())
    expect(onChange).toHaveBeenLastCalledWith('Leigh Teabing')
    expect(input).toHaveValue('Leigh Teabing')

    await userEvent.click(page.getByRole('button', { name: /Show suggestions/ }))
    await expect.element(option('Leigh Teabing')).toHaveAttribute('aria-selected', 'true')
  })

  test('a controlled value shows in the input', async () => {
    const [value, setValue] = createSignal<string | null>('Sophie Neveu')
    const { getByRole } = render(() => <Characters value={value()} onChange={setValue as never} />)

    expect(getByRole('combobox', { name: /Character/ })).toHaveValue('Sophie Neveu')
  })

  test('an invalid combobox shows the critical border and a disabled one blocks input', () => {
    const { getByRole, unmount } = render(() => <Characters invalid />)
    const box = getByRole('combobox', { name: /Character/ }).parentElement!

    expect(getComputedStyle(box).borderTopColor).toBe(resolved('color', colors.border.critical))
    unmount()

    const disabled = render(() => <Characters disabled />)
    expect(disabled.getByRole('combobox', { name: /Character/ })).toBeDisabled()
  })

  test('a combobox and a Button of every size are one height', () => {
    const { container } = render(() => (
      <For each={sizes}>
        {(size) => (
          <div>
            <Combobox<string>
              options={characters}
              size={size}
              itemComponent={(item) => (
                <Combobox.Item item={item.item}>{item.item.rawValue}</Combobox.Item>
              )}
            >
              <Combobox.Control>
                <Combobox.Input aria-label={size} />
              </Combobox.Control>
              <Combobox.Content />
            </Combobox>
            <Button size={size}>Alohomora</Button>
          </div>
        )}
      </For>
    ))

    for (const row of Array.from(container.children)) {
      const box = row.querySelector('input')!.parentElement!
      const button = row.querySelector('button')!
      expect(box.getBoundingClientRect().height).toBe(button.getBoundingClientRect().height)
    }
  })

  test('the list is an overlay surface as wide as the box and opens with an animation', async () => {
    const { getByRole } = render(() => (
      <div style={{ width: '15rem' }}>
        <Characters />
      </div>
    ))
    const box = getByRole('combobox', { name: /Character/ }).parentElement!

    await userEvent.click(page.getByRole('button', { name: /Show suggestions/ }))
    const panel = (await listbox().findElement()).parentElement!

    expect(getComputedStyle(panel).backgroundColor).toBe(
      resolved('backgroundColor', colors.background.elevationOverlay)
    )
    expect(getComputedStyle(panel).boxShadow).toBe(resolved('boxShadow', shadow.overlay))
    await expect
      .poll(() => panel.getBoundingClientRect().width)
      .toBe(box.getBoundingClientRect().width)
    expect(getComputedStyle(panel).animationName).toContain('open')
  })
})
