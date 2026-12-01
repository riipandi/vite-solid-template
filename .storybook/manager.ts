import geomLatin from '@fontsource-variable/geom/files/geom-latin-wght-normal.woff2'
import jetBrainsMonoLatin from '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2'
import { GLOBALS_UPDATED } from 'storybook/internal/core-events'
import { addons } from 'storybook/manager-api'
import { create, themes } from 'storybook/theming'
import { STORYBOOK_THEME_GLOBAL } from './theme-global'

/**
 * The manager is its own bundle, outside Vite, so the app's `@font-face`
 * rules never reach it. Its bundler inlines a `.woff2` import as a data URL;
 * only the Latin subset is loaded to keep that bundle small.
 */
const managerFonts = [
  new FontFace('Geom', `url(${geomLatin}) format("woff2")`, { weight: '300 900' }),
  new FontFace('JetBrains Mono', `url(${jetBrainsMonoLatin}) format("woff2")`, {
    weight: '100 800'
  })
]
for (const font of managerFonts) document.fonts.add(font)

/** The stacks match `fontFamily.body` and `fontFamily.monospace` in the design tokens. */
const fonts = {
  fontBase: 'Geom, ui-sans-serif, system-ui, sans-serif',
  fontCode: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
}
const managerThemes = {
  light: create({ ...themes.light, ...fonts }),
  dark: create({ ...themes.dark, ...fonts })
}

/**
 * Syncs Storybook's own chrome (sidebar, toolbar, panels) with the `theme`
 * toolbar global that drives the component theme in the preview.
 */
const darkQuery = '(prefers-color-scheme: dark)'

const isDark = (mode: unknown) =>
  mode === 'dark' || (mode === 'system' && window.matchMedia(darkQuery).matches)

const syncManagerTheme = (mode: unknown) => {
  addons.setConfig({ theme: isDark(mode) ? managerThemes.dark : managerThemes.light })
}

addons.register('theme-sync', (api) => {
  syncManagerTheme(api.getGlobals()[STORYBOOK_THEME_GLOBAL])

  api.on(GLOBALS_UPDATED, ({ userGlobals }) => {
    syncManagerTheme(userGlobals[STORYBOOK_THEME_GLOBAL])
  })

  /** Follow OS preference changes while the toolbar is on "system". */
  window.matchMedia(darkQuery).addEventListener('change', () => {
    syncManagerTheme(api.getGlobals()[STORYBOOK_THEME_GLOBAL])
  })
})
