import { create, themes } from 'storybook/theming'
import { isStorybookTheme, STORYBOOK_THEME_GLOBAL } from './theme-global'
import type { StorybookTheme } from './theme-global'

const member = (value: unknown, key: string): unknown =>
  typeof value === 'object' && value !== null ? Reflect.get(value, key) : undefined

/**
 * The toolbar mode as the preview's store holds it, which is current from the
 * first render. The URL (`globals=theme:dark`) covers a store that is not up
 * yet; no entry there means the toolbar default, `system`.
 */
function currentMode(): StorybookTheme {
  const preview = member(globalThis, '__STORYBOOK_PREVIEW__')
  const userGlobals = member(member(preview, 'storyStoreValue'), 'userGlobals')
  const get = member(userGlobals, 'get')
  const globals = typeof get === 'function' ? Reflect.apply(get, userGlobals, []) : undefined
  const stored = member(globals, STORYBOOK_THEME_GLOBAL)
  if (isStorybookTheme(stored)) return stored

  const fromUrl = new URLSearchParams(window.location.search)
    .get('globals')
    ?.split(';')
    .find((item) => item.startsWith(`${STORYBOOK_THEME_GLOBAL}:`))
    ?.slice(STORYBOOK_THEME_GLOBAL.length + 1)
  return isStorybookTheme(fromUrl) ? fromUrl : 'system'
}

/**
 * Docs pages render inside the preview, where the design tokens are defined,
 * so the theme reads the token variables instead of repeating the stacks.
 */
const fonts = { fontBase: 'var(--font-family-body)', fontCode: 'var(--font-family-monospace)' }
const docsThemes = {
  light: create({ ...themes.light, ...fonts }),
  dark: create({ ...themes.dark, ...fonts })
}

/** Storybook's own theme for the docs page chrome, following the toolbar; `system` follows the OS. */
export function docsTheme() {
  const mode = currentMode()
  const dark =
    mode === 'dark' ||
    (mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  return dark ? docsThemes.dark : docsThemes.light
}
