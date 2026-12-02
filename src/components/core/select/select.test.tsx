import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { createSignal, flush, For } from 'solid-js'
import { describe, expect, test, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import IconBook from '~icons/keyline-icons/book'
import { colors, shadow } from '#/styles/colors.css.ts'
import { Button } from '../button'
import { Select } from './select'
import type { SelectProps } from './select'

const sizes = ['small', 'medium', 'large', 'xlarge'] as const

const characters = ['Robert Langdon', 'Sophie Neveu', 'Leigh Teabing', 'Katherine Solomon']

function Characters(
  props: Partial<SelectProps<string>> & {
    invalid?: boolean
    onSelect?: (value: unknown) => void
  }
) {
  return (
    <Select<string>
      options={characters}
      placeholder='Choose a character'
      itemComponent={(item) => <Select.Item item={item.item}>{item.item.rawValue}</Select.Item>}
      size={props.size}
      variant={props.variant}
      disabled={props.disabled}
      multiple={props.multiple as false}
      defaultValue={props.defaultValue as string}
      value={props.value as string}
      onChange={props.onChange as (value: string | null) => void}
      onOpenChange={props.onOpenChange}
      validationState={props.invalid ? 'invalid' : 'valid'}
    >
      <Select.Label>Character</Select.Label>
      <Select.Trigger icon={IconBook} />
      <Select.Description>From The Da Vinci Code.</Select.Description>
      <Select.ErrorMessage>Pick someone from the Louvre.</Select.ErrorMessage>
      <Select.Content />
    </Select>
  )
}

const listbox = () => page.getByRole('listbox')
const option = (name: string) => page.getByRole('option', { name })

/** The value a token resolves to as a computed style, for a property. */
function resolved(property: 'backgroundColor' | 'boxShadow' | 'borderTopColor', token: string) {
  const probe = document.createElement('div')
  probe.style[property === 'borderTopColor' ? 'color' : property] = token
  document.body.append(probe)
  const computed = getComputedStyle(probe)
  const value = property === 'borderTopColor' ? computed.color : computed[property]
  probe.remove()
  return value
}

describe('Select Component', () => {
  test('the trigger is named by the label, shows the placeholder, and is described', async () => {
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole } = render(() => <Characters />)
        const trigger = getByRole('button', { name: /Character/ })

        expect(trigger).toHaveAttribute('aria-haspopup', 'listbox')
        expect(trigger).toHaveAttribute('aria-expanded', 'false')
        expect(trigger).toHaveAccessibleDescription('From The Da Vinci Code.')
        expect(trigger).toHaveTextContent('Choose a character')
        expect(trigger.querySelector('[data-placeholder-shown]')).not.toBeNull()
        for (const attribute of ['size', 'variant', 'icon', 'startslot', 'options']) {
          expect(trigger).not.toHaveAttribute(attribute)
        }
      },
      { scenario: 'select-closed' }
    )

    expectNoDiagnostics(artifact, { allow: ['EFFECT_WRITES_OWN_SOURCE'] })
  })

  test('ArrowDown opens it, ArrowDown moves, Enter picks Sophie Neveu, and focus returns to the trigger', async () => {
    const onChange = vi.fn()
    const { artifact } = await captureArtifact(
      async () => {
        const { getByRole } = render(() => <Characters onChange={onChange} />)
        const trigger = getByRole('button', { name: /Character/ })

        await userEvent.tab()
        expect(trigger).toHaveFocus()
        await userEvent.keyboard('{ArrowDown}')
        await listbox().findElement()
        expect(trigger).toHaveAttribute('aria-expanded', 'true')
        await expect.element(option('Robert Langdon')).toHaveAttribute('data-highlighted')

        await userEvent.keyboard('{ArrowDown}')
        await expect.element(option('Sophie Neveu')).toHaveAttribute('data-highlighted')
        await userEvent.keyboard('{Enter}')

        expect(onChange).toHaveBeenLastCalledWith('Sophie Neveu')
        await expect.poll(() => listbox().query()).toBeNull()
        await expect.poll(() => document.activeElement).toBe(trigger)
        expect(trigger).toHaveTextContent('Sophie Neveu')
        expect(trigger.querySelector('[data-placeholder-shown]')).toBeNull()
      },
      { scenario: 'select-keyboard-pick' }
    )

    expectNoDiagnostics(artifact, { allow: ['EFFECT_WRITES_OWN_SOURCE'] })
  })

  test('Home, End, and typeahead move the highlight, and Space opens it', async () => {
    render(() => <Characters />)

    await userEvent.tab()
    await userEvent.keyboard(' ')
    await listbox().findElement()

    await userEvent.keyboard('{End}')
    await expect.element(option('Katherine Solomon')).toHaveAttribute('data-highlighted')
    await userEvent.keyboard('{Home}')
    await expect.element(option('Robert Langdon')).toHaveAttribute('data-highlighted')
    await userEvent.keyboard('l')
    await expect.element(option('Leigh Teabing')).toHaveAttribute('data-highlighted')
  })

  test('Escape closes it with focus back on the trigger and no change', async () => {
    const onChange = vi.fn()
    const { getByRole } = render(() => <Characters onChange={onChange} />)
    const trigger = getByRole('button', { name: /Character/ })

    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}')
    await listbox().findElement()
    await userEvent.keyboard('{Escape}')

    await expect.poll(() => listbox().query()).toBeNull()
    await expect.poll(() => document.activeElement).toBe(trigger)
    expect(onChange).not.toHaveBeenCalled()
  })

  test('a click opens it and a click on an option picks it', async () => {
    const onChange = vi.fn()
    const { getByRole } = render(() => <Characters onChange={onChange} />)

    await userEvent.click(getByRole('button', { name: /Character/ }))
    await userEvent.click(await option('Leigh Teabing').findElement())

    expect(onChange).toHaveBeenLastCalledWith('Leigh Teabing')
    await expect.poll(() => listbox().query()).toBeNull()
  })

  test('the chosen option is marked selected in the list, and a controlled value shows', async () => {
    const [value, setValue] = createSignal<string | null>('Katherine Solomon')
    const { getByRole } = render(() => (
      <Characters value={value() as string} onChange={setValue as never} />
    ))
    const trigger = getByRole('button', { name: /Character/ })

    expect(trigger).toHaveTextContent('Katherine Solomon')
    await userEvent.click(trigger)
    await expect.element(option('Katherine Solomon')).toHaveAttribute('aria-selected', 'true')
    await userEvent.click(option('Robert Langdon'))
    flush()
    await expect.poll(() => trigger.textContent).toContain('Robert Langdon')
  })

  test('options may be objects: the text comes from optionTextValue, a disabled one is skipped, and groups are labelled', async () => {
    type House = { id: string; name: string; off?: boolean }
    const onChange = vi.fn()
    const { getByRole } = render(() => (
      <Select<House, { label: string; options: House[] }>
        options={[
          {
            label: 'Hogwarts',
            options: [
              { id: 'g', name: 'Gryffindor' },
              { id: 's', name: 'Slytherin', off: true },
              { id: 'r', name: 'Ravenclaw' }
            ]
          }
        ]}
        optionValue='id'
        optionTextValue='name'
        optionDisabled='off'
        optionGroupChildren='options'
        defaultValue={{ id: 'g', name: 'Gryffindor' }}
        onChange={onChange}
        itemComponent={(item) => (
          <Select.Item item={item.item}>{item.item.rawValue.name}</Select.Item>
        )}
        sectionComponent={(item) => <Select.Section>{item.section.rawValue.label}</Select.Section>}
      >
        <Select.Label>House</Select.Label>
        <Select.Trigger />
        <Select.Content />
      </Select>
    ))
    const trigger = getByRole('button', { name: /House/ })

    expect(trigger).toHaveTextContent('Gryffindor')
    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}')
    await listbox().findElement()
    expect(page.getByText('Hogwarts').query()).not.toBeNull()
    expect(option('Slytherin').element()).toHaveAttribute('aria-disabled', 'true')

    await userEvent.keyboard('{ArrowDown}')
    await expect.element(option('Ravenclaw')).toHaveAttribute('data-highlighted')
    await userEvent.keyboard('{Enter}')
    expect(onChange).toHaveBeenLastCalledWith({ id: 'r', name: 'Ravenclaw' })
  })

  test('multiple keeps the list open, lists the choices in the trigger, and unpicks on a second click', async () => {
    const { getByRole } = render(() => <Characters multiple />)
    const trigger = getByRole('button', { name: /Character/ })

    await userEvent.click(trigger)
    await userEvent.click(await option('Robert Langdon').findElement())
    await userEvent.click(option('Sophie Neveu'))

    expect(listbox().query()).not.toBeNull()
    await expect.poll(() => trigger.textContent).toContain('Robert Langdon, Sophie Neveu')
    await userEvent.click(option('Robert Langdon'))
    await expect.poll(() => trigger.textContent).not.toContain('Robert Langdon')
  })

  test('a disabled select cannot be opened and dims its box', async () => {
    const { getByRole } = render(() => <Characters disabled />)
    const trigger = getByRole('button', { name: /Character/ })

    expect(trigger).toBeDisabled()
    expect(getComputedStyle(trigger).cursor).toBe('not-allowed')
    await userEvent.click(trigger, { force: true })
    expect(listbox().query()).toBeNull()
  })

  test('an invalid select shows the critical border and the error message', () => {
    const { getByRole } = render(() => <Characters invalid />)
    const trigger = getByRole('button', { name: /Character/ })

    expect(getComputedStyle(trigger).borderTopColor).toBe(
      resolved('borderTopColor', colors.border.critical)
    )
    expect(trigger).toHaveAccessibleDescription(/Pick someone from the Louvre/)
  })

  test('a select and a Button of every size are one height', () => {
    const { container } = render(() => (
      <For each={sizes}>
        {(size) => (
          <div>
            <Select<string>
              options={characters}
              size={size}
              itemComponent={(item) => (
                <Select.Item item={item.item}>{item.item.rawValue}</Select.Item>
              )}
            >
              <Select.Trigger aria-label={size} />
              <Select.Content />
            </Select>
            <Button size={size}>Alohomora</Button>
          </div>
        )}
      </For>
    ))

    for (const row of Array.from(container.children)) {
      const trigger = row.querySelector('[aria-haspopup="listbox"]')!
      const button = row.querySelector('button:not([aria-haspopup])')!
      expect(trigger.getBoundingClientRect().height).toBe(button.getBoundingClientRect().height)
    }
  })

  test('the list is an overlay surface as wide as the trigger and opens with an animation', async () => {
    const { getByRole } = render(() => (
      <div style={{ width: '15rem' }}>
        <Characters />
      </div>
    ))
    const trigger = getByRole('button', { name: /Character/ })

    await userEvent.click(trigger)
    const list = await listbox().findElement()
    const panel = list.parentElement!

    expect(getComputedStyle(panel).backgroundColor).toBe(
      resolved('backgroundColor', colors.background.elevationOverlay)
    )
    expect(getComputedStyle(panel).boxShadow).toBe(resolved('boxShadow', shadow.overlay))
    await expect
      .poll(() => panel.getBoundingClientRect().width)
      .toBe(trigger.getBoundingClientRect().width)
    expect(getComputedStyle(panel).animationName).toContain('open')
  })

  test('with a name and a HiddenSelect it submits the chosen value with its form', async () => {
    const { container, getByRole } = render(() => (
      <form>
        <Select<string>
          options={characters}
          name='character'
          defaultValue='Sophie Neveu'
          itemComponent={(item) => <Select.Item item={item.item}>{item.item.rawValue}</Select.Item>}
        >
          <Select.Label>Character</Select.Label>
          <Select.Trigger />
          <Select.HiddenSelect />
          <Select.Content />
        </Select>
      </form>
    ))
    const form = container.querySelector('form')!

    expect(new FormData(form).get('character')).toBe('Sophie Neveu')
    await userEvent.click(getByRole('button', { name: /Character/ }))
    await userEvent.click(await option('Leigh Teabing').findElement())
    expect(new FormData(form).get('character')).toBe('Leigh Teabing')
  })
})
