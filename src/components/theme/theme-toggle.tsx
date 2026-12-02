import { useContext } from 'solid-js'
import IconMonitor from '~icons/keyline-icons/monitor'
import IconMoon from '~icons/keyline-icons/moon'
import IconSun from '~icons/keyline-icons/sun'
import { Button as BaseButton } from '#/components/core/button'
import type { IconGlyph } from '#/components/extra/icon'
import { ThemeContext } from './theme-provider'
import type { ThemeMode } from './theme-provider'
import * as styles from './theme.css.ts'

/** Each glyph carries the enter animation, so a mode change replays it. */
const glyphs: Record<ThemeMode, IconGlyph> = {
  system: (props) => <IconMonitor {...props} class={styles.icon} />,
  dark: (props) => <IconMoon {...props} class={styles.icon} />,
  light: (props) => <IconSun {...props} class={styles.icon} />
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

function nextMode(mode: ThemeMode): ThemeMode {
  return mode === 'system' ? 'dark' : mode === 'dark' ? 'light' : 'system'
}

export function ThemeToggle() {
  const { mode, setTheme } = useContext(ThemeContext)

  return (
    <BaseButton
      variant='ghost'
      icon={glyphs[mode()]}
      aria-label={`Theme: ${capitalize(mode())}. Click to switch to ${capitalize(nextMode(mode()))} mode.`}
      title={`Theme: ${capitalize(mode())}`}
      onClick={() => setTheme(nextMode(mode()))}
    />
  )
}
