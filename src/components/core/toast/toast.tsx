import { Toast as KToast } from '@kobalte/core/toast'
import { Portal } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createSignal, omit, onSettled, Show } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import IconX from '~icons/keyline-icons/x'
import { Icon } from '#/components/extra/icon'
import type { IconGlyph } from '#/components/extra/icon'
import type { ColorRole } from '#/styles/types.ts'
import { Button } from '../button'
import {
  actions,
  body,
  description,
  icon as iconStyle,
  list,
  region,
  title as titleStyle,
  toast
} from './toast.css.ts'

export { toaster } from '@kobalte/core/toast'

export type ToastColor = ColorRole
export type ToastPosition =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'

/**
 * A short message that appears over the page and goes by itself, on Kobalte's
 * Toast (`https://kobalte.dev/docs/core/components/toast`) with the look of Reshaped's
 * Toast (`https://www.reshaped.so/docs/components/toast`). Mount one
 * `Toast.Region` in the app, then call `toaster.show((props) => <Toast {...props} … />)`:
 * Kobalte's `toaster` hands each toast its `toastId`, and `toaster.update`,
 * `.dismiss`, `.clear`, and `.promise` work as Kobalte documents. How long a toast
 * stays comes from Kobalte: `duration` (milliseconds; the region's default is 5000),
 * `persistent`, and `priority` (`high` interrupts a screen reader, `low` waits).
 * The timer pauses while the pointer or focus is on a toast or the tab is idle; a
 * toast closes on its close button or `Escape`, and a swipe toward the window edge.
 * The region is a landmark: Alt + T moves focus to its list.
 */
export type ToastProps = Omit<ComponentProps<typeof KToast>, 'color' | 'title' | 'children'> & {
  /** @default 'neutral' */
  color?: ToastColor
  /** Glyph at the start. */
  icon?: IconGlyph
  title?: JSX.Element
  /** The message, under the title. */
  children?: JSX.Element
  /** Buttons or links under the message: small ghost Buttons with `color='inherit'` read on every colour. */
  actionsSlot?: JSX.Element
  /** Name of the close button. Kobalte's default is "Close". */
  closeAriaLabel?: string
}

function ToastRoot(props: ToastProps) {
  const rest = omit(
    props,
    'color',
    'icon',
    'title',
    'children',
    'actionsSlot',
    'closeAriaLabel',
    'class'
  )

  return (
    <KToast
      {...rest}
      as='div'
      toastId={props.toastId}
      class={[toast({ color: props.color }), props.class]}
    >
      <Show when={props.icon}>
        {(glyph) => (
          <div class={iconStyle}>
            <Icon svg={glyph()} size={5} />
          </div>
        )}
      </Show>
      <div class={body}>
        <Show when={props.title}>
          <KToast.Title class={titleStyle}>{props.title}</KToast.Title>
        </Show>
        <Show when={props.children}>
          <KToast.Description class={description}>{props.children}</KToast.Description>
        </Show>
        <Show when={props.actionsSlot}>
          <div class={actions}>{props.actionsSlot}</div>
        </Show>
      </div>
      <KToast.CloseButton
        as={Button}
        variant='ghost'
        color='inherit'
        size='small'
        icon={IconX}
        aria-label={props.closeAriaLabel}
      />
    </KToast>
  )
}

export type ToastRegionProps = Omit<ComponentProps<typeof KToast.Region>, 'children'> & {
  /** Where the toasts stack. A `start` region swipes left, the others right. @default 'bottom-end' */
  position?: ToastPosition
}

/**
 * The fixed area the toasts appear in, portaled to the body; it renders Kobalte's
 * `Toast.List` itself. Kobalte attaches the hotkey listener (Alt + T) in an effect
 * that reads the list's ref before the ref's write has landed, so the listener is
 * never attached; handing the keys over again once the region has mounted reruns
 * that effect.
 */
function ToastRegion(props: ToastRegionProps) {
  const rest = omit(props, 'position', 'hotkey', 'class')
  const [hotkey, setHotkey] = createSignal(() => props.hotkey ?? ['altKey', 'KeyT'])

  onSettled(() => {
    setHotkey((keys) => [...keys])
  })

  return (
    <Portal>
      <KToast.Region
        swipeDirection={props.position?.endsWith('start') ? 'left' : 'right'}
        {...rest}
        hotkey={hotkey()}
        class={[region({ position: props.position }), props.class]}
      >
        <KToast.List as='div' class={list} />
      </KToast.Region>
    </Portal>
  )
}

export const Toast = Object.assign(ToastRoot, { Region: ToastRegion })
