import type { JSX } from '@solidjs/web'
import { onCleanup } from 'solid-js'
import { expect, screen, waitFor } from 'storybook/test'
import IconCheck from '~icons/keyline-icons/check'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Button } from '../button'
import { Toast, toaster } from './toast'
import type { ToastColor, ToastPosition, ToastProps } from './toast'

const positions: ToastPosition[] = [
  'top-start',
  'top',
  'top-end',
  'bottom-start',
  'bottom',
  'bottom-end'
]
const colors: ToastColor[] = ['neutral', 'primary', 'critical', 'warning', 'positive']

const meta = preview.meta({
  title: 'Core Components/Toast',
  component: Toast,
  tags: ['autodocs', 'unstable'],
  /** Toasts are fixed to the window, so the docs page shows each story in its own frame. */
  parameters: { docs: { story: { inline: false, iframeHeight: '420px' } } },
  argTypes: {
    color: { control: 'inline-radio', options: colors },
    position: { control: 'select', options: positions }
  }
})

function show(props: Partial<ToastProps> = {}) {
  const { children = 'Hedwig delivered your Hogwarts letter.', ...rest } = props

  return toaster.show((shown) => (
    <Toast {...shown} duration={20000} title='Owl post' {...rest}>
      {children}
    </Toast>
  ))
}

/** One region per page; the toasts the stories show are cleared when the story goes. */
function Stage(props: { position?: ToastPosition; children: JSX.Element }) {
  onCleanup(() => toaster.clear())

  return (
    <>
      <Toast.Region position={props.position} />
      {props.children}
    </>
  )
}

/** Show a toast of each colour; the controls pick the colour and the region's place. */
export const Playground = meta.story({
  args: { color: 'neutral', position: 'bottom-end' },
  parameters: { controls: { disable: false, include: ['color', 'position', 'priority'] } },
  render: (args) => (
    <Stage position={args.position}>
      <Button onClick={() => show({ color: args.color, icon: IconCheck })}>Show a toast</Button>
    </Stage>
  )
})

/** The status is announced: a polite or assertive live region named by the title, in a labelled landmark. */
export const Announced = meta.story({
  render: () => (
    <Stage>
      <Button onClick={() => show()}>Show a toast</Button>
    </Stage>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show a toast' }))

    const status = await screen.findByRole('status')
    await expect(status).toHaveAttribute('aria-live', 'assertive')
    await expect(status).toHaveAccessibleName('Owl post')
    await expect(status).toHaveAccessibleDescription('Hedwig delivered your Hogwarts letter.')
    await expect(screen.getByRole('region', { name: /Notifications/ })).toContainElement(status)
  }
})

/** The close button and Escape dismiss a toast; the timer is paused while the pointer or focus is on it. */
export const Dismissed = meta.story({
  render: () => (
    <Stage>
      <Button onClick={() => show()}>Show a toast</Button>
    </Stage>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show a toast' }))
    await screen.findByRole('status')

    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(screen.queryByRole('status')).toBeNull())
  }
})

export const Colors = meta.story({
  render: () => (
    <Stage>
      <View gap={3}>
        <Button
          onClick={() => {
            for (const color of colors) show({ color, title: color, icon: IconCheck })
          }}
        >
          Show every colour
        </Button>
      </View>
    </Stage>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show every colour' }))

    await waitFor(() => expect(screen.getAllByRole('status').length).toBeGreaterThan(0))
  }
})

/** Buttons under the message: small ghost Buttons with `color='inherit'` read on every colour. */
export const Actions = meta.story({
  render: () => (
    <Stage position='top'>
      <Button
        onClick={() =>
          show({
            color: 'primary',
            icon: IconCheck,
            title: 'Hogwarts Express',
            children: 'The train leaves from platform 9¾.',
            actionsSlot: (
              <Button size='small' variant='ghost' color='inherit'>
                Undo
              </Button>
            )
          })
        }
      >
        Show a toast
      </Button>
    </Stage>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show a toast' }))

    const undo = await screen.findByRole('button', { name: 'Undo' })
    await waitFor(() => expect(undo).toBeVisible())
  }
})

/** Kobalte shows three toasts at once and queues the rest. */
export const Stacked = meta.story({
  render: () => (
    <Stage position='bottom'>
      <Button
        onClick={() => {
          show({ title: 'First owl' })
          show({ title: 'Second owl' })
          show({ title: 'Third owl' })
        }}
      >
        Show three toasts
      </Button>
    </Stage>
  )
})
