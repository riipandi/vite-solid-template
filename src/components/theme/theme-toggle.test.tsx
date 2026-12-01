import { fireEvent, render } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { beforeEach, describe, expect, test } from 'vitest'
import { darkThemeClass, lightThemeClass } from '#/styles/token.css.ts'
import { getThemeModeFromCookie, ThemeProvider } from './theme-provider'
import { ThemeToggle } from './theme-toggle'

describe('ThemeToggle', () => {
  beforeEach(() => {
    localStorage.removeItem('theme-preference')
    document.cookie = 'theme-preference=; Max-Age=0; Path=/'
    document.documentElement.dataset.theme = 'light'
    document.documentElement.dataset.themeMode = 'system'
    document.documentElement.classList.remove(darkThemeClass, lightThemeClass)
  })

  test('reads the initial mode from an SSR request cookie', () => {
    expect(getThemeModeFromCookie('session=abc; theme-preference=dark')).toBe('dark')
    expect(getThemeModeFromCookie('session=abc')).toBe('system')
  })

  test('hydrates from the same theme cookie as the server render', () => {
    document.cookie = 'theme-preference=dark; Path=/'

    const { getByRole } = render(() => (
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    ))

    expect(getByRole('button')).toHaveAccessibleName('Theme: Dark. Click to switch to Light mode.')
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
    expect(document.cookie).toContain('theme-preference=dark')
    expect(document.documentElement.classList.contains(darkThemeClass)).toBe(true)
    expect(button).toHaveAccessibleName('Theme: Dark. Click to switch to Light mode.')

    fireEvent.click(button)
    flush()
    expect(localStorage.getItem('theme-preference')).toBe('light')
    expect(document.documentElement.classList.contains(lightThemeClass)).toBe(true)
    expect(button).toHaveAccessibleName('Theme: Light. Click to switch to System mode.')

    fireEvent.click(button)
    flush()
    expect(localStorage.getItem('theme-preference')).toBe('system')
  })
})
