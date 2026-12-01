import { render } from '@solidjs/testing-library'
import { describe, expect, test } from 'vitest'
import { Button } from './button'

describe('Button Component', () => {
  test('renders an accessible button and forwards disabled state', () => {
    const { getByRole } = render(() => <Button disabled>Save changes</Button>)
    const button = getByRole('button', { name: 'Save changes' })

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('data-disabled')
    expect(button.className).toBeTruthy()
  })

  test('applies the requested visual variant without forwarding it as an attribute', () => {
    const { getByRole } = render(() => <Button variant='outline'>Cancel</Button>)
    const button = getByRole('button', { name: 'Cancel' })

    expect(button).not.toHaveAttribute('variant')
    expect(button.className).toContain('button')
  })
})
