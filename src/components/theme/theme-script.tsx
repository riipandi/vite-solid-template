/**
 * Runs before first paint so `data-theme` on <html> selects the right colour
 * mode (see `#/styles/colors.css.ts`) without a flash of the wrong theme.
 */
export function ThemeScript(props: { nonce?: string } = {}) {
  return (
    <script nonce={props.nonce}>{`(() => {
  const key = 'theme-preference'
  const isMode = (value) => value === 'system' || value === 'light' || value === 'dark'
  let mode = 'system'
  try {
    const cookieMode = document.cookie
      .split(';')
      .map((cookie) => cookie.trim())
      .find((cookie) => cookie.startsWith(key + '='))
      ?.slice(key.length + 1)
    mode = isMode(cookieMode) ? cookieMode : localStorage.getItem(key)
    if (!isMode(mode)) mode = 'system'
  } catch {}
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
  const root = document.documentElement
  root.dataset.themeMode = mode
  root.dataset.theme = mode === 'dark' || (mode === 'system' && prefersDark) ? 'dark' : 'light'
})()`}</script>
  )
}
