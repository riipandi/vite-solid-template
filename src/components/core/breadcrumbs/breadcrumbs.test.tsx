import { captureArtifact, expectNoDiagnostics } from '@solidjs/diagnostics'
import { render } from '@solidjs/testing-library'
import { describe, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import IconStar from '~icons/keyline-icons/star'
import { colors } from '#/styles/colors.css.ts'
import { Breadcrumbs } from './breadcrumbs'
import type { BreadcrumbsProps } from './breadcrumbs'

function Trail(props: Partial<BreadcrumbsProps>) {
  return (
    <Breadcrumbs {...props}>
      <Breadcrumbs.Item href='/hogwarts'>Hogwarts</Breadcrumbs.Item>
      <Breadcrumbs.Item href='/hogwarts/towers'>Towers</Breadcrumbs.Item>
      <Breadcrumbs.Item href='/hogwarts/towers/gryffindor'>Gryffindor</Breadcrumbs.Item>
      <Breadcrumbs.Item href='/hogwarts/towers/gryffindor/dormitory'>Dormitory</Breadcrumbs.Item>
      <Breadcrumbs.Item href='/hogwarts/towers/gryffindor/dormitory/bed'>Bed</Breadcrumbs.Item>
      <Breadcrumbs.Item>Harry's trunk</Breadcrumbs.Item>
    </Breadcrumbs>
  )
}

describe('Breadcrumbs Component', () => {
  test('is a labelled nav of an ordered list, with links and the current page as a disabled link', () => {
    const { getByRole, getAllByRole, getByText } = render(() => <Trail />)

    expect(getByRole('navigation', { name: /breadcrumbs/i })).toBeInTheDocument()
    expect(getAllByRole('listitem')).toHaveLength(6)
    expect(getAllByRole('link')).toHaveLength(6)
    expect(getByRole('link', { name: 'Hogwarts' })).toHaveAttribute('href', '/hogwarts')
    expect(getByRole('link', { name: 'Hogwarts' })).not.toHaveAttribute('aria-current')
    expect(getByText("Harry's trunk")).toHaveAttribute('aria-current', 'page')
    expect(getByText("Harry's trunk")).toHaveAttribute('aria-disabled', 'true')
    expect(getByText("Harry's trunk")).not.toHaveAttribute('href')
  })

  test('draws a separator after every item but the last, hidden from assistive technology', () => {
    const { container } = render(() => <Trail />)
    const separators = Array.from(container.querySelectorAll('li > span[aria-hidden=true]'))

    expect(separators).toHaveLength(6)
    expect(separators.filter((node) => getComputedStyle(node).display !== 'none')).toHaveLength(5)
    expect(separators[0]!.querySelector('svg')).not.toBeNull()
  })

  test('a text separator replaces the chevron and a glyph is drawn by Icon', () => {
    const { container, unmount } = render(() => <Trail separator='/' />)

    expect(container.querySelector('li > span[aria-hidden=true]')).toHaveTextContent('/')
    unmount()

    const other = render(() => <Trail separator={IconStar} />)
    expect(other.container.querySelector('li > span[aria-hidden=true] svg')).not.toBeNull()
  })

  test('color primary colours the links, and the current page stays neutral', () => {
    const probe = (token: string) => {
      const el = document.createElement('div')
      el.style.color = token
      document.body.append(el)
      const value = getComputedStyle(el).color
      el.remove()
      return value
    }
    const { getByRole, getByText } = render(() => <Trail color='primary' />)

    expect(getComputedStyle(getByRole('link', { name: 'Hogwarts' })).color).toBe(
      probe(colors.foreground.primary)
    )
    expect(getComputedStyle(getByText("Harry's trunk")).color).toBe(
      probe(colors.foreground.neutral)
    )
  })

  test('a long trail collapses behind a button that reveals every item', async () => {
    const { artifact } = await captureArtifact(
      async () => {
        const { getAllByRole, getByRole, queryByRole } = render(() => (
          <Trail defaultVisibleItems={3} expandAriaLabel='Show hidden steps' />
        ))

        expect(getAllByRole('listitem')).toHaveLength(4)
        expect(queryByRole('link', { name: 'Towers' })).toBeNull()
        expect(getByRole('link', { name: 'Hogwarts' })).toBeInTheDocument()

        await userEvent.click(getByRole('button', { name: 'Show hidden steps' }))
        expect(getAllByRole('listitem')).toHaveLength(6)
        expect(getByRole('link', { name: 'Towers' })).toBeInTheDocument()
        expect(queryByRole('button')).toBeNull()
      },
      { scenario: 'breadcrumbs-collapse' }
    )

    expectNoDiagnostics(artifact)
  })

  test('disableExpand shows the hidden items as a plain ellipsis', () => {
    const { queryByRole, getByRole } = render(() => <Trail defaultVisibleItems={3} disableExpand />)

    expect(queryByRole('button')).toBeNull()
    expect(getByRole('img', { name: 'Hidden items' })).toBeInTheDocument()
  })

  test('an item with onClick is a clickable link', async () => {
    const onClick = vi.fn()
    const { getByText } = render(() => (
      <Breadcrumbs>
        <Breadcrumbs.Item onClick={onClick}>Diagon Alley</Breadcrumbs.Item>
        <Breadcrumbs.Item>Ollivanders</Breadcrumbs.Item>
      </Breadcrumbs>
    ))

    await userEvent.click(getByText('Diagon Alley'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
