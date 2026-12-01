export function ThemeScript(props: { nonce?: string } = {}) {
  return (
    <script nonce={props.nonce}>{`try {
  const key = 'theme-preference'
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
  document.documentElement.dataset.themeMode = mode
  document.documentElement.dataset.theme = useDark ? 'dark' : 'light'
} catch {
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
  document.documentElement.dataset.themeMode = 'system'
  document.documentElement.dataset.theme = prefersDark ? 'dark' : 'light'
}`}</script>
  )
}
