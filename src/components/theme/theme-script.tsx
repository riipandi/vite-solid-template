export function ThemeScript() {
  return (
    <script>{`try {
  const storedMode = localStorage.getItem('theme-preference')
  const useDark = storedMode === 'dark' || (storedMode !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.dataset.theme = useDark ? 'dark' : 'light'
} catch {
  document.documentElement.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}`}</script>
  )
}
