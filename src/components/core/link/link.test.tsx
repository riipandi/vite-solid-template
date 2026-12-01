import { render } from '@solidjs/testing-library'
import { describe, expect, test } from 'vitest'
import IconCheck from '~icons/keyline-icons/check'
import { colors } from '#/styles/colors.css.ts'
import { Link } from './link'

describe('Link Component', () => {
  test('is a link with its href, without leaking visual props', () => {
    const { getByRole } = render(() => (
      <Link href='https://hogwarts.test/library' color='critical' variant='plain'>
        Restricted Section
      </Link>
    ))
    const link = getByRole('link', { name: 'Restricted Section' })

    expect(link).toHaveAttribute('href', 'https://hogwarts.test/library')
    for (const attribute of ['color', 'variant', 'icon']) {
      expect(link).not.toHaveAttribute(attribute)
    }
  })

  test('underlines by default, not when plain, and takes the colour token', () => {
    const { getByRole } = render(() => (
      <>
        <Link href='/a'>Underlined</Link>
        <Link href='/b' variant='plain' color='inherit'>
          Plain
        </Link>
      </>
    ))
    const reference = document.createElement('div')
    reference.style.color = colors.foreground.primary
    document.body.append(reference)

    expect(getComputedStyle(getByRole('link', { name: 'Underlined' })).textDecorationLine).toBe(
      'underline'
    )
    expect(getComputedStyle(getByRole('link', { name: 'Plain' })).textDecorationLine).toBe('none')
    expect(getComputedStyle(getByRole('link', { name: 'Underlined' })).color).toBe(
      getComputedStyle(reference).color
    )
    reference.remove()
  })

  test('draws a glyph before the text', () => {
    const { getByRole } = render(() => (
      <Link href='/c' icon={IconCheck}>
        Verified
      </Link>
    ))
    const link = getByRole('link', { name: 'Verified' })

    expect(link.querySelector('svg')).not.toBeNull()
    expect(getComputedStyle(link).display).toBe('inline-flex')
  })

  test('disabled drops the href and takes the disabled colour', () => {
    const { getByRole } = render(() => (
      <>
        <Link href='/d'>Enabled</Link>
        <Link href='/d' disabled>
          Disabled
        </Link>
      </>
    ))
    const disabled = getByRole('link', { name: 'Disabled' })

    expect(disabled).not.toHaveAttribute('href')
    expect(disabled).toHaveAttribute('aria-disabled', 'true')
    expect(getComputedStyle(disabled).textDecorationLine).toBe('none')
    expect(getComputedStyle(disabled).color).not.toBe(
      getComputedStyle(getByRole('link', { name: 'Enabled' })).color
    )
  })
})
