import { fireEvent, render } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { beforeEach, describe, expect, test } from 'vitest'
import { ThemeProvider } from './theme-provider'
import { ThemeToggle } from './theme-toggle'

describe('ThemeToggle', () => {
  beforeEach(() => {
    localStorage.removeItem('theme-preference')
    document.documentElement.dataset.theme = 'light'
  })

  test('cycles through system, dark, and light modes', () => {
    const { getByRole } = render(() => (
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    ))
    const button = getByRole('button')

    expect(button).toHaveAccessibleName('Theme: System. Click to switch to Dark mode.')

    fireEvent.click(button)
    flush()
    expect(localStorage.getItem('theme-preference')).toBe('dark')
    expect(button).toHaveAccessibleName('Theme: Dark. Click to switch to Light mode.')

    fireEvent.click(button)
    flush()
    expect(localStorage.getItem('theme-preference')).toBe('light')
    expect(button).toHaveAccessibleName('Theme: Light. Click to switch to System mode.')

    fireEvent.click(button)
    flush()
    expect(localStorage.getItem('theme-preference')).toBe('system')
  })
})
