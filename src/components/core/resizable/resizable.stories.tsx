import { expect } from 'storybook/test'
import { Text } from '#/components/extra/text'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Resizable } from './resizable'
import type { ResizableProps } from './resizable'

/**
 * The opt-out names the finding: Kobalte's Resizable reads its merged props in
 * an effect callback and Solid reports STRICT_READ_UNTRACKED from the library.
 */
const kobalteDiagnostic = { consoleErrors: 'off' } as const

function Panes(props: Pick<ResizableProps, 'direction' | 'variant'>) {
  return (
    <View height={40} borderColor='neutralFaded' borderRadius='medium'>
      <Resizable direction={props.direction} variant={props.variant} style={{ height: '100%' }}>
        <Resizable.Panel initialSize={0.4} minSize={0.2}>
          <View padding={3}>
            <Text variant='label.small'>Library</Text>
          </View>
        </Resizable.Panel>
        <Resizable.Handle aria-label='Resize the library' />
        <Resizable.Panel initialSize={0.6} minSize={0.2}>
          <View padding={3}>
            <Text variant='label.small'>Archive</Text>
          </View>
        </Resizable.Panel>
      </Resizable>
    </View>
  )
}

const meta = preview.meta({
  title: 'Core Components/Resizable',
  component: Resizable,
  tags: ['autodocs'],
  parameters: kobalteDiagnostic,
  argTypes: {
    direction: { control: 'inline-radio', options: ['row', 'column'] },
    variant: { control: 'inline-radio', options: ['bordered', 'borderless'] }
  }
})

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { direction: 'row', variant: 'bordered' },
  parameters: { controls: { disable: false, include: ['direction', 'variant'] } },
  render: (args) => <Panes direction={args.direction} variant={args.variant} />
})

export const Bordered = meta.story({ render: () => <Panes variant='bordered' /> })

/** The line shows only while the handle is hovered, focused, or dragged. */
export const Borderless = meta.story({ render: () => <Panes variant='borderless' /> })

export const Column = meta.story({ render: () => <Panes direction='column' /> })

/** The arrow keys move the focused handle and the panels follow. */
export const KeyboardResize = meta.story({
  render: () => <Panes />,
  play: async ({ canvas, userEvent }) => {
    const handle = canvas.getByRole('separator', { name: 'Resize the library' })
    const before = canvas
      .getByText('Library')
      .closest('[data-kb-resizable-panel]')!
      .getBoundingClientRect().width

    await userEvent.tab()
    await expect(handle).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')

    await expect(
      canvas.getByText('Library').closest('[data-kb-resizable-panel]')!.getBoundingClientRect()
        .width
    ).toBeGreaterThan(before)
  }
})
