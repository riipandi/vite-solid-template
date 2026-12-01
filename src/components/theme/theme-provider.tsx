import { createContext, createEffect, createMemo } from 'solid-js'
import { createSignal, onSettled, useContext } from 'solid-js'
import type { Accessor, ParentProps } from 'solid-js'

export type ThemeMode = 'system' | 'light' | 'dark'
export type ResolvedTheme = 'light' | 'dark'

type ThemeContextValue = {
  mode: Accessor<ThemeMode>
  theme: Accessor<ResolvedTheme>
  setTheme: (mode: ThemeMode) => void
}

const storageKey = 'theme-preference'
const ThemeContext = createContext<ThemeContextValue>()

function isThemeMode(value: string | null): value is ThemeMode {
  return value === 'system' || value === 'light' || value === 'dark'
}

export function ThemeProvider(props: ParentProps) {
  const initialTheme =
    typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark'
      ? 'dark'
      : 'light'
  const [mode, setMode] = createSignal<ThemeMode>('system')
  const [systemTheme, setSystemTheme] = createSignal<ResolvedTheme>(initialTheme)
  const theme = createMemo<ResolvedTheme>(() => {
    const currentMode = mode()
    return currentMode === 'system' ? systemTheme() : currentMode
  })

  function setTheme(nextMode: ThemeMode) {
    setMode(nextMode)
    try {
      window.localStorage.setItem(storageKey, nextMode)
    } catch {}
  }

  onSettled(() => {
    if (typeof window === 'undefined') return

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const updateSystemTheme = () => setSystemTheme(mediaQuery.matches ? 'dark' : 'light')

    updateSystemTheme()
    mediaQuery.addEventListener('change', updateSystemTheme)

    try {
      const storedMode = window.localStorage.getItem(storageKey)
      if (isThemeMode(storedMode)) setMode(storedMode)
    } catch {}

    return () => mediaQuery.removeEventListener('change', updateSystemTheme)
  })

  createEffect(
    () => theme(),
    (resolvedTheme) => {
      if (typeof document !== 'undefined') {
        document.documentElement.dataset.theme = resolvedTheme
      }
    }
  )

  return <ThemeContext value={{ mode, theme, setTheme }}>{props.children}</ThemeContext>
}

export function useTheme() {
  return useContext(ThemeContext)
}
