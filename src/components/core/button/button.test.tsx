import { render } from '@solidjs/testing-library'
import { describe, expect, test } from 'vitest'
import IconX from '~icons/keyline-icons/x'
import { Button } from './button'

describe('Button Component', () => {
  test('renders an accessible button and forwards disabled state', () => {
    const { getByRole } = render(() => <Button disabled>Save changes</Button>)
    const button = getByRole('button', { name: 'Save changes' })

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('data-disabled')
  })

  test('applies visual props without forwarding them as attributes', () => {
    const { getByRole } = render(() => (
      <Button variant='outline' color='primary' size='large' rounded raised fullWidth>
        Cancel
      </Button>
    ))
    const button = getByRole('button', { name: 'Cancel' })

    for (const attribute of ['variant', 'color', 'size', 'rounded', 'raised', 'fullWidth']) {
      expect(button).not.toHaveAttribute(attribute)
    }
    expect(button.className).toContain('button')
  })

  test('renders an icon-only button labelled through aria-label', () => {
    const { getByRole } = render(() => <Button aria-label='Close' icon={IconX} />)

    expect(getByRole('button', { name: 'Close' })).toBeInTheDocument()
  })

  test('draws a glyph at the start and the end, hidden from assistive technology', () => {
    const { getByRole } = render(() => (
      <Button icon={IconX} endIcon={IconX}>
        Close
      </Button>
    ))
    const button = getByRole('button', { name: 'Close' })
    const icons = button.querySelectorAll('[aria-hidden="true"]')

    expect(icons).toHaveLength(2)
    for (const icon of icons) expect(icon.querySelector('svg')).not.toBeNull()
  })

  test('shows a loader and blocks interaction while loading', () => {
    const { getByRole } = render(() => (
      <Button loading loadingAriaLabel='Saving'>
        Save
      </Button>
    ))
    const button = getByRole('button')

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    expect(getByRole('status', { name: 'Saving' })).toBeInTheDocument()
  })

  test('renders a link when href is set', () => {
    const { getByRole } = render(() => <Button href='/docs'>Docs</Button>)

    expect(getByRole('link', { name: 'Docs' })).toHaveAttribute('href', '/docs')
  })

  test('styles disabled from Kobalte state, but keeps colours while loading', () => {
    const { getByRole } = render(() => (
      <>
        <Button color='primary'>Enabled</Button>
        <Button color='primary' disabled>
          Disabled
        </Button>
        <Button color='primary' loading loadingAriaLabel='Saving'>
          Loading
        </Button>
      </>
    ))
    const background = (name: string | RegExp) =>
      getComputedStyle(getByRole('button', { name })).backgroundColor

    expect(background('Disabled')).not.toBe(background('Enabled'))
    expect(
      getComputedStyle(getByRole('status', { name: 'Saving' }).parentElement!).backgroundColor
    ).toBe(background('Enabled'))
  })
})
