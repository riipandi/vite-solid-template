import { useContext } from 'solid-js'
import { Button as BaseButton } from '#/components/core/button'
import { ThemeContext } from './theme-provider'
import type { ThemeMode } from './theme-provider'
import * as styles from './theme.css.ts'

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
      icon={
        mode() === 'system' ? (
          <svg aria-hidden='true' class={styles.icon} viewBox='0 0 24 24'>
            <path d='M5 4H19C20.65685 4 22 5.34315 22 7V13C22 14.65685 20.65685 16 19 16H5C3.34315 16 2 14.65685 2 13V7C2 5.34315 3.34315 4 5 4ZM12 16V20M8 20H16' />
          </svg>
        ) : mode() === 'dark' ? (
          <svg aria-hidden='true' class={styles.icon} viewBox='0 0 24 24'>
            <path d='M21 12C21 16.9706 16.9706 21 12 21C7.0294 21 3 16.9706 3 12C3 7.0294 7.0294 3 12 3C9.9618 5.5477 10.1652 9.2206 12.4723 11.5277C14.7794 13.8348 18.4523 14.0382 21 12Z' />
          </svg>
        ) : (
          <svg aria-hidden='true' class={styles.icon} viewBox='0 0 24 24'>
            <path d='M16.5 12C16.5 14.4854 14.4854 16.5 12 16.5C9.5147 16.5 7.5 14.4854 7.5 12C7.5 9.5147 9.5147 7.5 12 7.5C14.4854 7.5 16.5 9.5147 16.5 12ZM20.5 12L22 12M18.0104 18.0104L19.0711 19.0711M12 20.5L12 22M5.9896 18.0104L4.9289 19.0711M3.5 12L2 12M5.9896 5.9896L4.9289 4.9289M12 3.5L12 2M18.0104 5.9896L19.0711 4.9289' />
          </svg>
        )
      }
      aria-label={`Theme: ${capitalize(mode())}. Click to switch to ${capitalize(nextMode(mode()))} mode.`}
      title={`Theme: ${capitalize(mode())}`}
      onClick={() => setTheme(nextMode(mode()))}
    />
  )
}
