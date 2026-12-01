import { render } from '@solidjs/testing-library'
import { describe, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { Card } from './card'

describe('Card Component', () => {
  test('is a plain box without a role, and does not leak its props', () => {
    const { getByText } = render(() => (
      <Card padding={6} raised selected borderRadius='medium'>
        Marauder's Map
      </Card>
    ))
    const content = getByText("Marauder's Map")
    const card = content.parentElement!

    expect(card.localName).toBe('div')
    for (const attribute of ['padding', 'raised', 'selected', 'borderRadius']) {
      expect(card).not.toHaveAttribute(attribute)
    }
    expect(getComputedStyle(content).paddingLeft).toBe('24px')
  })

  test('renders a link with href and a button with onClick', async () => {
    const onClick = vi.fn()
    const { getByRole } = render(() => (
      <>
        <Card href='https://louvre.test/pyramid'>Pyramid</Card>
        <Card onClick={onClick}>Cryptex</Card>
      </>
    ))

    expect(getByRole('link', { name: 'Pyramid' })).toHaveAttribute(
      'href',
      'https://louvre.test/pyramid'
    )
    await userEvent.click(getByRole('button', { name: 'Cryptex' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  test('raised uses the raised shadow and selected draws the primary ring', () => {
    const { getByText } = render(() => (
      <>
        <Card>Base</Card>
        <Card raised>Raised</Card>
        <Card selected>Selected</Card>
      </>
    ))
    const root = (text: string) => getByText(text).parentElement!

    expect(getComputedStyle(root('Base')).boxShadow).not.toBe(
      getComputedStyle(root('Raised')).boxShadow
    )
    expect(root('Selected')).toHaveAttribute('data-selected')
    expect(getComputedStyle(root('Selected').firstElementChild!, '::after').content).toBe('""')
    expect(getComputedStyle(root('Base').firstElementChild!, '::after').content).toBe('none')
  })

  test('names and describes the card from its title and description', () => {
    const { getByRole } = render(() => (
      <Card role='region'>
        <Card.Header>
          <Card.Title>Gringotts</Card.Title>
          <Card.Description>Vault 713 is sealed.</Card.Description>
          <Card.HeaderAction>
            <button type='button' aria-label='Open vault'>
              +
            </button>
          </Card.HeaderAction>
        </Card.Header>
        <Card.Footer>Footer</Card.Footer>
      </Card>
    ))
    const card = getByRole('region', { name: 'Gringotts' })

    expect(card).toHaveAccessibleDescription('Vault 713 is sealed.')
    expect(getByRole('button', { name: 'Open vault' })).toBeInTheDocument()
  })
})
