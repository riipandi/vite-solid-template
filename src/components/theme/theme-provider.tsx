import { getRequestEvent } from '@solidjs/web'
import { createContext, createEffect, createMemo } from 'solid-js'
import { createSignal, onSettled } from 'solid-js'
import type { Accessor, ParentProps } from 'solid-js'

export type ThemeMode = 'system' | 'light' | 'dark'
export type ResolvedTheme = 'light' | 'dark'

type ThemeContextValue = {
  mode: Accessor<ThemeMode>
  theme: Accessor<ResolvedTheme>
  setTheme: (mode: ThemeMode) => void
}

const storageKey = 'theme-preference'
export const ThemeContext = createContext<ThemeContextValue>()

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

/** Client: `ThemeScript` sets `data-theme-mode` before first paint. Server: the request cookie. */
function getInitialMode(initialMode?: ThemeMode): ThemeMode {
  if (initialMode) return initialMode
  if (typeof document !== 'undefined') {
    const mode = document.documentElement.dataset.themeMode
    return isThemeMode(mode) ? mode : 'system'
  }
  return getThemeModeFromCookie(getRequestEvent()?.request.headers.get('cookie'))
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
    const secure = window.location.protocol === 'https:' ? '; Secure' : ''
    document.cookie = `${storageKey}=${nextMode}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`
  }

  onSettled(() => {
    if (typeof window === 'undefined') return

    const mediaQuery = window.matchMedia?.('(prefers-color-scheme: dark)')
    const updateSystemTheme = () => setSystemTheme(mediaQuery?.matches ? 'dark' : 'light')

    updateSystemTheme()
    mediaQuery?.addEventListener('change', updateSystemTheme)

    return () => mediaQuery?.removeEventListener('change', updateSystemTheme)
  })

  createEffect(
    () => ({ mode: mode(), theme: theme() }),
    ({ mode: currentMode, theme: resolvedTheme }) => {
      if (typeof document !== 'undefined') {
        document.documentElement.dataset.themeMode = currentMode
        document.documentElement.dataset.theme = resolvedTheme
      }
    }
  )

  return <ThemeContext value={{ mode, theme, setTheme }}>{props.children}</ThemeContext>
}
