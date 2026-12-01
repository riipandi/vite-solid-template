import { render } from '@solidjs/testing-library'
import { describe, expect, test } from 'vitest'
import IconCheck from '~icons/keyline-icons/check'
import { Alert } from './alert'

describe('Alert Component', () => {
  test('is an alert only when critical, otherwise a status', () => {
    const { getAllByRole } = render(() => (
      <>
        <Alert title='Vault 713'>Neutral message</Alert>
        <Alert color='critical' title='Dementors'>
          Critical message
        </Alert>
      </>
    ))

    expect(getAllByRole('status')).toHaveLength(1)
    expect(getAllByRole('alert')).toHaveLength(1)
    expect(getAllByRole('alert')[0]).toHaveTextContent('Dementors')
  })

  test('shows title, message, and actions and does not leak its props', () => {
    const { getByRole, getByText } = render(() => (
      <Alert color='warning' inline bleed={2} actionsSlot={<a href='/undo'>Undo</a>}>
        The cryptex is locked.
      </Alert>
    ))
    const alert = getByRole('status')

    expect(getByText('The cryptex is locked.')).toBeInTheDocument()
    expect(getByRole('link', { name: 'Undo' })).toBeInTheDocument()
    for (const attribute of ['color', 'inline', 'bleed', 'actionsSlot', 'title']) {
      expect(alert).not.toHaveAttribute(attribute)
    }
  })

  test('a bleeding alert is square and pulls out of its container', () => {
    const { getAllByRole } = render(() => (
      <div style={{ padding: '16px' }}>
        <Alert>Regular</Alert>
        <Alert bleed={4}>Bleeding</Alert>
      </div>
    ))
    const [regular, bleeding] = getAllByRole('status')

    expect(getComputedStyle(regular!).borderTopLeftRadius).not.toBe('0px')
    expect(getComputedStyle(bleeding!).borderTopLeftRadius).toBe('0px')
    expect(getComputedStyle(bleeding!).marginLeft).toBe('-16px')
  })

  test('tints each colour differently and hides its glyph from assistive technology', () => {
    const { container } = render(() => (
      <>
        <Alert icon={IconCheck} color='positive'>
          Done
        </Alert>
        <Alert color='critical'>Failed</Alert>
      </>
    ))
    const [positive, critical] = Array.from(container.querySelectorAll('[role]'))

    expect(getComputedStyle(positive!).backgroundColor).not.toBe(
      getComputedStyle(critical!).backgroundColor
    )
    expect(container.querySelector('svg')!.closest('[aria-hidden=true]')).not.toBeNull()
  })
})
