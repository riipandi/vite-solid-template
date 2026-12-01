import { darkThemeClass, lightThemeClass } from '#/styles/token.css.ts'

export function ThemeScript(props: { nonce?: string } = {}) {
  return (
    <script nonce={props.nonce}>{`try {
  const key = 'theme-preference'
  const root = document.documentElement
  const lightClass = '${lightThemeClass}'
  const darkClass = '${darkThemeClass}'
  const cookieMode = document.cookie
    .split(';')
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(key + '='))
    ?.slice(key.length + 1)
  let storedMode = cookieMode
  if (storedMode !== 'system' && storedMode !== 'light' && storedMode !== 'dark') {
    try {
      storedMode = localStorage.getItem(key)
    } catch {}
  }
  const mode = storedMode === 'system' || storedMode === 'light' || storedMode === 'dark' ? storedMode : 'system'
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
  const useDark = mode === 'dark' || (mode === 'system' && prefersDark)
  root.classList.remove(lightClass, darkClass)
  root.classList.add(useDark ? darkClass : lightClass)
  root.dataset.themeMode = mode
  root.dataset.theme = useDark ? 'dark' : 'light'
} catch {
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
  const resolvedTheme = prefersDark ? 'dark' : 'light'
  const root = document.documentElement
  root.classList.remove('${lightThemeClass}', '${darkThemeClass}')
  root.classList.add(prefersDark ? '${darkThemeClass}' : '${lightThemeClass}')
  root.dataset.themeMode = 'system'
  root.dataset.theme = resolvedTheme
}`}</script>
  )
}
