import { render } from '@solidjs/testing-library'
import { describe, expect, test } from 'vitest'
import { Text } from './text'

describe('Text Component', () => {
  test('renders title variants as headings and applies the text style', () => {
    const { getByRole } = render(() => <Text variant='title.h2'>Heading</Text>)
    const heading = getByRole('heading', { level: 2, name: 'Heading' })

    expect(getComputedStyle(heading).fontSize).toBe('32px')
    expect(getComputedStyle(heading).fontWeight).toBe('600')
    expect(getComputedStyle(heading).marginTop).toBe('0px')
  })

  test('applies colour, weight override and line clamping', () => {
    const { getByText } = render(() => (
      <Text as='p' variant='paragraph.small' color='neutralFaded' weight='bold' maxLines={2}>
        Body
      </Text>
    ))
    const text = getByText('Body')

    expect(text.tagName).toBe('P')
    expect(getComputedStyle(text).fontWeight).toBe('700')
    expect(getComputedStyle(text).webkitLineClamp).toBe('2')
  })

  test('is polymorphic: `as` picks the element and types its props', () => {
    const { getByRole } = render(() => (
      <Text as='a' variant='label.small' href='/docs'>
        Docs
      </Text>
    ))

    expect(getByRole('link', { name: 'Docs' })).toHaveAttribute('href', '/docs')
  })
})
