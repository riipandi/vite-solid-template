import { render } from '@solidjs/testing-library'
import { For } from 'solid-js'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { Button } from '#/components/core/button'
import { colors } from './colors.css.ts'
import type { ControlSize } from './types.ts'
import { control, field, menuItem, surface } from './utils.css.ts'

const sizes: ControlSize[] = ['small', 'medium', 'large', 'xlarge']

/** A colour token as the browser resolves it, for comparing with computed styles. */
function resolved(property: 'color' | 'backgroundColor', token: string) {
  const probe = document.createElement('div')
  probe.style[property] = token
  document.body.append(probe)
  const value = getComputedStyle(probe)[property]
  probe.remove()
  return value
}

beforeEach(() => {
  document.documentElement.dataset.theme = 'light'
})

afterEach(() => {
  delete document.documentElement.dataset.theme
})

describe('control recipe', () => {
  test('is as tall as a Button of the same size', () => {
    const { getByRole, getByTestId } = render(() => (
      <>
        <For each={sizes}>
          {(size) => (
            <div>
              <Button size={size}>{`Button ${size}`}</Button>
              <div class={control({ size })} data-testid={size}>
                Hermione Granger
              </div>
            </div>
          )}
        </For>
      </>
    ))

    for (const size of sizes) {
      const button = getByRole('button', { name: `Button ${size}` })
      expect(getByTestId(size).getBoundingClientRect().height).toBe(
        button.getBoundingClientRect().height
      )
    }
  })

  test('shows the critical border when invalid, on the box or on the root around it', () => {
    const { getByTestId } = render(() => (
      <>
        <div class={control()} data-invalid data-testid='own'>
          Own
        </div>
        <div data-invalid>
          <div class={control()} data-testid='wrapped'>
            Wrapped
          </div>
        </div>
        <div class={control()} data-testid='valid'>
          Valid
        </div>
      </>
    ))
    const critical = resolved('color', colors.border.critical)

    expect(getComputedStyle(getByTestId('own')).borderTopColor).toBe(critical)
    expect(getComputedStyle(getByTestId('wrapped')).borderTopColor).toBe(critical)
    expect(getComputedStyle(getByTestId('valid')).borderTopColor).not.toBe(critical)
  })

  test('mutes the box when disabled and draws no box for the headless variant', () => {
    const { getByTestId } = render(() => (
      <>
        <div class={control()} data-disabled data-testid='disabled'>
          Disabled
        </div>
        <div class={control({ variant: 'headless' })} data-testid='headless'>
          Headless
        </div>
      </>
    ))

    expect(getComputedStyle(getByTestId('disabled')).backgroundColor).toBe(
      resolved('backgroundColor', colors.background.disabledFaded)
    )
    expect(getComputedStyle(getByTestId('headless')).backgroundColor).toBe('rgba(0, 0, 0, 0)')
    expect(getComputedStyle(getByTestId('headless')).borderTopColor).toBe('rgba(0, 0, 0, 0)')
  })

  test('draws the focus ring around a box that holds the focused input', () => {
    const { getByTestId, getByLabelText } = render(() => (
      <div class={control()} data-testid='box'>
        <input aria-label='Spell' />
      </div>
    ))

    expect(getComputedStyle(getByTestId('box')).outlineStyle).toBe('none')
    getByLabelText('Spell').focus()
    expect(getComputedStyle(getByTestId('box')).outlineStyle).toBe('solid')
  })
})

describe('field parts', () => {
  test('style the label, description, and error message by size', () => {
    const { getByText } = render(() => (
      <div class={field.root.medium}>
        <label class={field.label.medium} data-required>
          Patronus
        </label>
        <div class={field.description.medium}>Name the animal</div>
        <div class={field.errorMessage.medium}>Expecto, not expecta</div>
      </div>
    ))
    const labelStyle = getComputedStyle(getByText('Patronus'))

    expect(labelStyle.fontSize).toBe('14px')
    expect(labelStyle.fontWeight).toBe('500')
    expect(getComputedStyle(getByText('Patronus'), '::after').content).toBe('"*" / ""')
    expect(getComputedStyle(getByText('Name the animal')).color).toBe(
      resolved('color', colors.foreground.neutralFaded)
    )
    expect(getComputedStyle(getByText('Name the animal')).fontSize).toBe('12px')
    expect(getComputedStyle(getByText('Expecto, not expecta')).color).toBe(
      resolved('color', colors.foreground.critical)
    )
  })

  test('large uses the larger label and a wider gap', () => {
    const { getByText } = render(() => (
      <div class={field.root.large}>
        <label class={field.label.large}>Patronus</label>
      </div>
    ))

    expect(getComputedStyle(getByText('Patronus')).fontSize).toBe('16px')
    expect(getComputedStyle(getByText('Patronus')).marginBottom).toBe('6px')
  })
})

describe('surface recipe', () => {
  test('sets the elevation background, a border, and a radius', () => {
    const { getByTestId } = render(() => (
      <div class={surface({ elevation: 'overlay', rounded: 'large' })} data-testid='panel'>
        Gringotts
      </div>
    ))
    const panel = getComputedStyle(getByTestId('panel'))

    expect(panel.backgroundColor).toBe(
      resolved('backgroundColor', colors.background.elevationOverlay)
    )
    expect(panel.borderTopWidth).toBe('1px')
    expect(panel.borderTopLeftRadius).toBe('10px')
  })

  test('inverts to the other colour mode, for the surface and what it holds', () => {
    const { getByTestId } = render(() => (
      <>
        <div class={surface()} data-testid='plain'>
          <p data-testid='plain-text'>Plain</p>
        </div>
        <div class={surface({ inverted: true })} data-testid='inverted'>
          <p data-testid='inverted-text'>Inverted</p>
        </div>
      </>
    ))
    const background = (id: string) => getComputedStyle(getByTestId(id)).backgroundColor

    /** Light page: the inverted surface wears dark tokens (`#1D1D1D`, text `#F2F2F2`). */
    expect(background('plain')).toBe('rgb(255, 255, 255)')
    expect(background('inverted')).toBe('rgb(29, 29, 29)')
    expect(getComputedStyle(getByTestId('inverted-text')).color).toBe('rgb(242, 242, 242)')

    document.documentElement.dataset.theme = 'dark'

    /** Dark page: the inverted surface wears light tokens. */
    expect(background('plain')).toBe('rgb(29, 29, 29)')
    expect(background('inverted')).toBe('rgb(255, 255, 255)')
    expect(getComputedStyle(getByTestId('inverted-text')).color).toBe('rgb(31, 31, 31)')
  })
})

describe('menuItem recipe', () => {
  test('is as tall as a control of the same size', () => {
    const { getByTestId } = render(() => (
      <>
        <For each={['small', 'medium', 'large'] as const}>
          {(size) => (
            <>
              <div class={menuItem({ size })} data-testid={`item-${size}`}>
                Minerva McGonagall
              </div>
              <div class={control({ size })} data-testid={`box-${size}`}>
                Minerva McGonagall
              </div>
            </>
          )}
        </For>
      </>
    ))

    for (const size of ['small', 'medium', 'large']) {
      expect(getByTestId(`item-${size}`).getBoundingClientRect().height).toBe(
        getByTestId(`box-${size}`).getBoundingClientRect().height
      )
    }
  })

  test('highlights, selects, and mutes from Kobalte state', () => {
    const { getByTestId } = render(() => (
      <>
        <div class={menuItem()} data-testid='rest'>
          Rest
        </div>
        <div class={menuItem()} data-highlighted data-testid='highlighted'>
          Highlighted
        </div>
        <div class={menuItem({ color: 'primary' })} data-selected data-testid='selected'>
          Selected
        </div>
        <div class={menuItem({ color: 'critical' })} data-highlighted data-testid='critical'>
          Critical
        </div>
        <div class={menuItem()} data-checked data-testid='checked'>
          Checked
        </div>
        <div class={menuItem()} data-checked data-highlighted data-testid='checked-highlighted'>
          Checked and highlighted
        </div>
        <div class={menuItem()} data-disabled data-testid='disabled'>
          Disabled
        </div>
      </>
    ))
    const style = (id: string) => getComputedStyle(getByTestId(id))

    expect(style('rest').backgroundColor).toBe('rgba(0, 0, 0, 0)')
    expect(style('highlighted').backgroundColor).toBe(
      resolved('backgroundColor', colors.background.neutralHighlightedFaded)
    )
    expect(style('selected').backgroundColor).toBe(
      resolved('backgroundColor', colors.background.primaryHighlightedFaded)
    )
    expect(style('selected').color).toBe(resolved('color', colors.foreground.primary))
    expect(style('critical').color).toBe(resolved('color', colors.foreground.critical))
    expect(style('critical').backgroundColor).toBe(
      resolved('backgroundColor', colors.background.criticalFaded)
    )
    expect(style('checked').backgroundColor).toBe('rgba(0, 0, 0, 0)')
    expect(style('checked-highlighted').backgroundColor).toBe(
      resolved('backgroundColor', colors.background.neutralHighlightedFaded)
    )
    expect(style('disabled').color).toBe(resolved('color', colors.foreground.disabled))
  })
})
