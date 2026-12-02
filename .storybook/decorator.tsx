import { createEffect, createMemo, createSignal, onSettled, Show } from 'solid-js'
import type { ParentProps } from 'solid-js'
import { createJSXDecorator } from 'storybook-solidjs-vite'
import { CanvasControls } from './canvas-controls'
import { isStorybookTheme, STORYBOOK_THEME_GLOBAL } from './theme-global'
import type { StorybookTheme } from './theme-global'

const isTestRun = () => Reflect.get(globalThis, '__vitest_browser__') === true

const darkQuery = '(prefers-color-scheme: dark)'

/**
 * Applies the toolbar mode to `<html>` the way `ThemeProvider` does, without
 * its cookie: Storybook never changes the app's saved preference. `system`
 * follows the OS and updates when it changes.
 */
function ThemeSync(props: ParentProps<{ mode: StorybookTheme }>) {
  const [systemDark, setSystemDark] = createSignal(window.matchMedia(darkQuery).matches)
  const theme = createMemo(() =>
    props.mode === 'system' ? (systemDark() ? 'dark' : 'light') : props.mode
  )

  onSettled(() => {
    const query = window.matchMedia(darkQuery)
    const update = () => setSystemDark(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  })

  createEffect(
    () => ({ mode: props.mode, theme: theme() }),
    ({ mode, theme: resolved }) => {
      document.documentElement.dataset.themeMode = mode
      document.documentElement.dataset.theme = resolved
    }
  )

  return <>{props.children}</>
}

export const withTheme = createJSXDecorator((Story, context) => {
  const mode = () => {
    const value: unknown = context.globals[STORYBOOK_THEME_GLOBAL]
    return isStorybookTheme(value) ? value : 'system'
  }

  return (
    <ThemeSync mode={mode()}>
      <Story />
      {/* A docs page renders many stories inline, and the test run measures the page: neither gets the fixed overlay. */}
      <Show when={context.viewMode !== 'docs' && !isTestRun()}>
        <CanvasControls />
      </Show>
    </ThemeSync>
  )
})
