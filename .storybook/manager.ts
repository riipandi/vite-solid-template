import jetBrainsMonoLatin from '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2'
import alloVariable from 'allo-font/fonts/webfonts/AlloVariable.woff2'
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
  new FontFace('Allo', `url(${alloVariable}) format("woff2")`, { weight: '100 900' }),
  new FontFace('JetBrains Mono', `url(${jetBrainsMonoLatin}) format("woff2")`, {
    weight: '100 800'
  })
]
for (const font of managerFonts) document.fonts.add(font)

/** The stacks match `fontFamily.body` and `fontFamily.monospace` in the design tokens. */
const fonts = {
  fontBase: 'Allo, ui-sans-serif, system-ui, sans-serif',
  fontCode: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
}
const managerThemes = {
  light: create({ ...themes.light, ...fonts }),
  dark: create({ ...themes.dark, ...fonts })
}

/**
 * Each group is a sidebar root, collapsed on first load except Core Components.
 * `collapsedRoots` takes root ids (the slugged title), not titles. A story opened
 * by URL still expands its own group.
 */
addons.setConfig({
  /** The addon panel (Controls, Interactions, Accessibility) starts closed; the `A` key opens it. */
  layout: { showPanel: false },
  sidebar: { showRoots: true, collapsedRoots: ['extra-components', 'foundations'] }
})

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
