import { render } from '@solidjs/testing-library'
import { describe, expect, test } from 'vitest'
import { View } from './view'

describe('View Component', () => {
  test('renders as a flex column when a layout prop is passed', () => {
    const { getByTestId } = render(() => <View data-testid='view' gap={4} />)
    const view = getByTestId('view')

    expect(getComputedStyle(view).display).toBe('flex')
    expect(getComputedStyle(view).flexDirection).toBe('column')
    expect(getComputedStyle(view).rowGap).toBe('16px')
  })

  test('renders a custom element and keeps native attributes', () => {
    const { getByRole } = render(() => (
      <View as='section' aria-label='Profile' direction='row' padding={2} />
    ))
    const view = getByRole('region', { name: 'Profile' })

    expect(view.tagName).toBe('SECTION')
    expect(getComputedStyle(view).flexWrap).toBe('wrap')
    expect(getComputedStyle(view).paddingTop).toBe('8px')
  })
})
