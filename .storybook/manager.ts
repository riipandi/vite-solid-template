import { GLOBALS_UPDATED } from 'storybook/internal/core-events'
import { addons } from 'storybook/manager-api'
import { themes } from 'storybook/theming'
import { STORYBOOK_THEME_GLOBAL } from './theme-global'

/**
 * Syncs Storybook's own chrome (sidebar, toolbar, panels) with the `theme`
 * toolbar global that drives the component theme in the preview.
 */
const darkQuery = '(prefers-color-scheme: dark)'

const isDark = (mode: unknown) =>
  mode === 'dark' || (mode === 'system' && window.matchMedia(darkQuery).matches)

const syncManagerTheme = (mode: unknown) => {
  addons.setConfig({ theme: isDark(mode) ? themes.dark : themes.light })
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
