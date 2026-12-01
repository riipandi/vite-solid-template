import { getRequestEvent } from '@solidjs/web'
import { createContext, createEffect, createMemo } from 'solid-js'
import { createSignal, onSettled, useContext } from 'solid-js'
import type { Accessor, ParentProps } from 'solid-js'
import { darkThemeClass, lightThemeClass } from '#/styles/token.css.ts'

export type ThemeMode = 'system' | 'light' | 'dark'
export type ResolvedTheme = 'light' | 'dark'

type ThemeContextValue = {
  mode: Accessor<ThemeMode>
  theme: Accessor<ResolvedTheme>
  setTheme: (mode: ThemeMode) => void
}

const storageKey = 'theme-preference'
const ThemeContext = createContext<ThemeContextValue>()

function isThemeMode(value: string | null | undefined): value is ThemeMode {
  return value === 'system' || value === 'light' || value === 'dark'
}

export function getThemeModeFromCookie(cookieHeader: string | null | undefined): ThemeMode {
  const value = cookieHeader
    ?.split(';')
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(`${storageKey}=`))
    ?.slice(storageKey.length + 1)

  return isThemeMode(value) ? value : 'system'
}

function getStoredMode() {
  if (typeof document === 'undefined') return undefined

  const hasCookie = document.cookie
    .split(';')
    .some((cookie) => cookie.trim().startsWith(`${storageKey}=`))
  if (hasCookie) return getThemeModeFromCookie(document.cookie)

  try {
    const localMode = window.localStorage.getItem(storageKey)
    return isThemeMode(localMode) ? localMode : undefined
  } catch {
    return undefined
  }
}

function getInitialMode(initialMode?: ThemeMode): ThemeMode {
  if (initialMode) return initialMode

  if (typeof document !== 'undefined') {
    const hasCookie = document.cookie
      .split(';')
      .some((cookie) => cookie.trim().startsWith(`${storageKey}=`))
    if (hasCookie) return getThemeModeFromCookie(document.cookie)
  }

  if (typeof window === 'undefined') {
    return getThemeModeFromCookie(getRequestEvent()?.request.headers.get('cookie'))
  }

  return 'system'
}

export function ThemeProvider(props: ParentProps<{ initialMode?: ThemeMode }>) {
  const initialTheme =
    typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark'
      ? 'dark'
      : 'light'
  const [mode, setMode] = createSignal<ThemeMode>(getInitialMode(props.initialMode))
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

    if (typeof document !== 'undefined') {
      const secure = window.location.protocol === 'https:' ? '; Secure' : ''
      document.cookie = `${storageKey}=${nextMode}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`
    }
  }

  onSettled(() => {
    if (typeof window === 'undefined') return

    const mediaQuery = window.matchMedia?.('(prefers-color-scheme: dark)')
    const updateSystemTheme = () => setSystemTheme(mediaQuery?.matches ? 'dark' : 'light')

    updateSystemTheme()
    mediaQuery?.addEventListener('change', updateSystemTheme)

    if (!props.initialMode) {
      const storedMode = getStoredMode()
      if (storedMode) setMode(storedMode)
    }

    return () => mediaQuery?.removeEventListener('change', updateSystemTheme)
  })

  createEffect(
    () => ({ mode: mode(), theme: theme() }),
    ({ mode: currentMode, theme: resolvedTheme }) => {
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle(lightThemeClass, resolvedTheme === 'light')
        document.documentElement.classList.toggle(darkThemeClass, resolvedTheme === 'dark')
        document.documentElement.dataset.themeMode = currentMode
        document.documentElement.dataset.theme = resolvedTheme
      }
    }
  )

  return <ThemeContext value={{ mode, theme, setTheme }}>{props.children}</ThemeContext>
}

export function useTheme() {
  return useContext(ThemeContext)
}
