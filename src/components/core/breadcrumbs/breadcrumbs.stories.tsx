import { expect, fn } from 'storybook/test'
import IconStar from '~icons/keyline-icons/star'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Breadcrumbs } from './breadcrumbs'
import type { BreadcrumbsProps } from './breadcrumbs'

const meta = preview.meta({
  title: 'Core Components/Breadcrumbs',
  component: Breadcrumbs,
  tags: ['autodocs'],
  argTypes: { color: { control: 'inline-radio', options: ['neutral', 'primary'] } }
})

function Trail(props: Partial<BreadcrumbsProps>) {
  return (
    <Breadcrumbs {...props}>
      <Breadcrumbs.Item href='#hogwarts'>Hogwarts</Breadcrumbs.Item>
      <Breadcrumbs.Item href='#towers'>Towers</Breadcrumbs.Item>
      <Breadcrumbs.Item href='#gryffindor'>Gryffindor</Breadcrumbs.Item>
      <Breadcrumbs.Item href='#dormitory'>Dormitory</Breadcrumbs.Item>
      <Breadcrumbs.Item href='#bed'>Bed</Breadcrumbs.Item>
      <Breadcrumbs.Item>Harry's trunk</Breadcrumbs.Item>
    </Breadcrumbs>
  )
}

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { color: 'neutral' },
  parameters: { controls: { disable: false, include: ['color', 'defaultVisibleItems'] } },
  render: (args) => <Trail {...args} />
})

export const Colors = meta.story({
  render: () => (
    <View gap={4}>
      <Trail color='neutral' aria-label='Neutral trail' />
      <Trail color='primary' aria-label='Primary trail' />
    </View>
  )
})

/** A text or a glyph separator replaces the chevron. */
export const Separators = meta.story({
  render: () => (
    <View gap={4}>
      <Trail separator='/' aria-label='Slash trail' />
      <Trail separator={IconStar} aria-label='Star trail' />
    </View>
  )
})

/** A long trail keeps its first item and its last ones, and a button reveals the rest. */
export const Collapsed = meta.story({
  render: () => <Trail defaultVisibleItems={3} expandAriaLabel='Show hidden rooms' />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByRole('link', { name: 'Towers' })).toBeNull()

    await userEvent.click(canvas.getByRole('button', { name: 'Show hidden rooms' }))

    await expect(canvas.getByRole('link', { name: 'Towers' })).toBeInTheDocument()
  }
})

export const CollapsedWithoutExpand = meta.story({
  render: () => <Trail defaultVisibleItems={3} disableExpand expandAriaLabel='Hidden rooms' />
})

export const Clickable = meta.story({
  args: { onClick: fn() },
  render: (args) => (
    <Breadcrumbs>
      <Breadcrumbs.Item onClick={args.onClick}>Diagon Alley</Breadcrumbs.Item>
      <Breadcrumbs.Item>Ollivanders</Breadcrumbs.Item>
    </Breadcrumbs>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Diagon Alley'))

    await expect(args.onClick).toHaveBeenCalledTimes(1)
  }
})
