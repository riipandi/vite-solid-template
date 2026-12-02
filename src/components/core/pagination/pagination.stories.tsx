import { createSignal } from 'solid-js'
import { expect, fn } from 'storybook/test'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Pagination } from './pagination'

const meta = preview.meta({
  title: 'Core Components/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  args: { count: 10 },
  argTypes: { onPageChange: { control: false } }
})

/** Every prop is a control; the other stories pin one at a time. */
export const Playground = meta.story({
  args: { count: 12, siblingCount: 1, showFirst: true, showLast: true, disabled: false },
  parameters: {
    controls: {
      disable: false,
      include: ['count', 'siblingCount', 'showFirst', 'showLast', 'fixedItems', 'disabled']
    }
  },
  render: (args) => <Pagination {...args} defaultPage={5} />
})

export const FewPages = meta.story({
  render: () => <Pagination count={5} defaultPage={2} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: '2' })).toHaveAttribute('aria-current', 'page')
  }
})

/** Ellipses stand in for the pages between the edges and the current page. */
export const ManyPages = meta.story({
  render: () => (
    <View gap={4}>
      <Pagination aria-label='Start' count={40} defaultPage={1} />
      <Pagination aria-label='Middle' count={40} defaultPage={20} />
      <Pagination aria-label='End' count={40} defaultPage={40} />
    </View>
  )
})

export const FirstPage = meta.story({
  render: () => <Pagination count={8} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Previous page' })).toBeDisabled()
  }
})

export const LastPage = meta.story({
  render: () => <Pagination count={8} defaultPage={8} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Next page' })).toBeDisabled()
  }
})

/** The labels name the icon-only buttons and each page. */
export const Labels = meta.story({
  render: () => (
    <Pagination
      count={6}
      defaultPage={2}
      previousAriaLabel='Earlier chapter'
      nextAriaLabel='Later chapter'
      pageAriaLabel={(page) => `Chapter ${page}`}
    />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Earlier chapter' })).toBeEnabled()
    await expect(canvas.getByRole('button', { name: 'Chapter 2' })).toHaveAttribute(
      'aria-current',
      'page'
    )
  }
})

/** Tab reaches the buttons; Enter and Space press them, and the current page follows. */
export const KeyboardNavigation = meta.story({
  args: { onPageChange: fn() },
  render: (args) => <Pagination count={5} onPageChange={args.onPageChange} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: '1' })).toHaveFocus()
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    await expect(args.onPageChange).toHaveBeenLastCalledWith(2)
    await userEvent.tab()
    await userEvent.keyboard(' ')
    await expect(args.onPageChange).toHaveBeenLastCalledWith(3)
    await expect(canvas.getByRole('button', { name: '3' })).toHaveAttribute('aria-current', 'page')
  }
})

export const Controlled = meta.story({
  render: () => {
    const [page, setPage] = createSignal(3)

    return (
      <View gap={3}>
        <Pagination count={9} page={page()} onPageChange={setPage} />
        <span>Page {page()} of 9.</span>
      </View>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Next page' }))

    await expect(canvas.getByText('Page 4 of 9.')).toBeVisible()
  }
})
