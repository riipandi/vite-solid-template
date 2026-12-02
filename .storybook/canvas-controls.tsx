import { createEffect, createMemo, createSignal, For, onSettled } from 'solid-js'
import { viewport } from '#/styles/tokens.css.ts'
import * as styles from './canvas-controls.css.ts'

type Direction = 'ltr' | 'rtl'

/** The design token viewports, smallest first; `small` starts at 0 px. */
const sizes = [
  { label: 'S', min: 0 },
  { label: 'M', min: viewport.medium },
  { label: 'L', min: viewport.large },
  { label: 'XL', min: viewport.xlarge }
] as const

/** Kept outside the component so the direction survives a move between stories. */
const [direction, setDirection] = createSignal<Direction>('ltr')

/**
 * Floating canvas overlay: the viewport size the layout is using, and a switch
 * between left-to-right and right-to-left. The size follows the token
 * viewports, so it names the breakpoint a component's responsive props see.
 */
export function CanvasControls() {
  const [width, setWidth] = createSignal(document.documentElement.clientWidth)

  onSettled(() => {
    const update = () => setWidth(document.documentElement.clientWidth)
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  })

  /** Logical CSS follows the document direction; leaving the canvas restores it for docs pages. */
  createEffect(direction, (next) => {
    document.documentElement.dir = next
    return () => {
      document.documentElement.dir = 'ltr'
    }
  })

  const current = createMemo(() => {
    const w = width()
    return sizes.findLast((item) => w >= item.min)?.label
  })

  return (
    <div class={styles.bar}>
      <div class={styles.sizes} aria-hidden='true' title={`${width()}px`}>
        <For each={sizes}>
          {(item) => (
            <span class={styles.size} data-active={item.label === current() ? '' : undefined}>
              {item.label}
            </span>
          )}
        </For>
      </div>
      <button
        type='button'
        class={styles.direction}
        /** Not a tab stop: a modal part hides the page behind it, and a focusable element inside that fails axe. */
        tabindex={-1}
        aria-label={`Toggle direction, currently ${direction()}`}
        onClick={() => setDirection(direction() === 'ltr' ? 'rtl' : 'ltr')}
      >
        {direction().toUpperCase()}
      </button>
    </div>
  )
}
