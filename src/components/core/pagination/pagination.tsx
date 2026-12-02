import { Pagination as KPagination, usePaginationContext } from '@kobalte/core/pagination'
import type { JSX } from '@solidjs/web'
import { createContext, omit, Show, useContext } from 'solid-js'
import type { Accessor, ComponentProps } from 'solid-js'
import IconChevronLeft from '~icons/keyline-icons/chevron-left'
import IconChevronRight from '~icons/keyline-icons/chevron-right'
import { Button } from '../button'
import { ellipsis, page as pageClass, root } from './pagination.css.ts'

const PaginationContext = createContext<{
  previous: Accessor<string>
  next: Accessor<string>
  pageLabel: Accessor<((page: number) => string) | undefined>
}>({ previous: () => 'Previous page', next: () => 'Next page', pageLabel: () => undefined })

/**
 * A row of page buttons, on Kobalte's Pagination
 * (`https://kobalte.dev/docs/core/components/pagination`) with the look of
 * Reshaped's Pagination (`https://www.reshaped.so/docs/components/pagination`).
 * State comes from Kobalte: `page` and `defaultPage` (from 1) with
 * `onPageChange(page)`, `count` (the number of pages, Reshaped's `total`),
 * `siblingCount`, `showFirst`, `showLast`, `fixedItems`, `disabled`. Without
 * children it draws the previous button, the pages with ellipses, and the next
 * button; the current page is a solid primary button with `aria-current`. The
 * previous and next buttons are icon-only, so their labels are props.
 */
export type PaginationProps = Omit<
  ComponentProps<typeof KPagination>,
  'itemComponent' | 'ellipsisComponent' | 'children'
> & {
  /** Replaces the default layout: `Pagination.Previous`, `.Items`, `.Next`. */
  children?: JSX.Element
  /** Accessible name of the previous button. @default 'Previous page' */
  previousAriaLabel?: string
  /** Accessible name of the next button. @default 'Next page' */
  nextAriaLabel?: string
  /** Accessible name of each page button; without it the button is named by its number. */
  pageAriaLabel?: (page: number) => string
}

function PaginationRoot(props: PaginationProps) {
  const rest = omit(
    props,
    'count',
    'onPageChange',
    'children',
    'previousAriaLabel',
    'nextAriaLabel',
    'pageAriaLabel',
    'class'
  )

  return (
    <PaginationContext
      value={{
        previous: () => props.previousAriaLabel ?? 'Previous page',
        next: () => props.nextAriaLabel ?? 'Next page',
        pageLabel: () => props.pageAriaLabel
      }}
    >
      <KPagination
        aria-label='Pagination'
        {...rest}
        count={props.count}
        onPageChange={(page) => props.onPageChange?.(page)}
        class={[root, props.class]}
        itemComponent={(item) => <PaginationItem page={item.page} />}
        ellipsisComponent={() => <PaginationEllipsis />}
      >
        <Show
          when={props.children}
          fallback={
            <>
              <PaginationPrevious />
              <PaginationItems />
              <PaginationNext />
            </>
          }
        >
          {props.children}
        </Show>
      </KPagination>
    </PaginationContext>
  )
}

/** The button for one page: solid primary when it is the current one, a ghost otherwise. */
function PaginationItem(props: { page: number }) {
  const context = useContext(PaginationContext)
  const pagination = usePaginationContext()
  const selected = () => pagination.page() === props.page

  return (
    <KPagination.Item
      as={Button}
      page={props.page}
      size='small'
      variant={selected() ? 'solid' : 'ghost'}
      color={selected() ? 'primary' : 'neutral'}
      class={pageClass}
      aria-label={context.pageLabel()?.(props.page)}
    >
      {props.page}
    </KPagination.Item>
  )
}

function PaginationEllipsis() {
  return <KPagination.Ellipsis class={ellipsis}>...</KPagination.Ellipsis>
}

function PaginationItems() {
  return <KPagination.Items />
}

function PaginationPrevious() {
  const context = useContext(PaginationContext)

  return (
    <KPagination.Previous
      as={Button}
      variant='ghost'
      size='small'
      icon={IconChevronLeft}
      aria-label={context.previous()}
    />
  )
}

function PaginationNext() {
  const context = useContext(PaginationContext)

  return (
    <KPagination.Next
      as={Button}
      variant='ghost'
      size='small'
      icon={IconChevronRight}
      aria-label={context.next()}
    />
  )
}

export const Pagination = Object.assign(PaginationRoot, {
  Previous: PaginationPrevious,
  Items: PaginationItems,
  Next: PaginationNext,
  Item: PaginationItem,
  Ellipsis: PaginationEllipsis
})
