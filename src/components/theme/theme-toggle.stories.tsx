import { createMemo, createSignal } from 'solid-js'
import type { ParentProps } from 'solid-js'
import { createJSXDecorator } from 'storybook-solidjs-vite'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview.tsx'
import { ThemeContext } from './theme-provider'
import type { ThemeMode } from './theme-provider'
import { ThemeToggle } from './theme-toggle'

/**
 * A stand-in for `ThemeProvider`: the real one writes the `theme-preference`
 * cookie, and Storybook must never change the app's saved mode. The canvas
 * colours follow the toolbar; this only drives the toggle's own state.
 */
function LocalTheme(props: ParentProps) {
  const [mode, setMode] = createSignal<ThemeMode>('system')
  const theme = createMemo(() => (mode() === 'dark' ? 'dark' : 'light'))

  return <ThemeContext value={{ mode, theme, setTheme: setMode }}>{props.children}</ThemeContext>
}

const meta = preview.meta({
  title: 'Foundations/ThemeToggle',
  component: ThemeToggle,
  decorators: [
    createJSXDecorator((Story) => (
      <LocalTheme>
        <Story />
      </LocalTheme>
    ))
  ]
})

export const Default = meta.story({})

/** One click moves system to dark to light and back to system, and the label names the next mode. */
export const CyclesModes = meta.story({
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole('button')
    await expect(toggle).toHaveAccessibleName('Theme: System. Click to switch to Dark mode.')

    await userEvent.click(toggle)
    await expect(toggle).toHaveAccessibleName('Theme: Dark. Click to switch to Light mode.')

    await userEvent.click(toggle)
    await expect(toggle).toHaveAccessibleName('Theme: Light. Click to switch to System mode.')

    await userEvent.click(toggle)
    await expect(toggle).toHaveAccessibleName('Theme: System. Click to switch to Dark mode.')
    await expect(document.cookie).not.toContain('theme-preference')
  }
})
