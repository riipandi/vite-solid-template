import { Calendar as KCalendar } from '@kobalte/core/calendar'
import type { CalendarRootOptions } from '@kobalte/core/calendar'
import type { JSX } from '@solidjs/web'
import { createContext, omit, Repeat, Show, useContext } from 'solid-js'
import type { Accessor, ComponentProps } from 'solid-js'
import IconChevronLeft from '~icons/keyline-icons/chevron-left'
import IconChevronRight from '~icons/keyline-icons/chevron-right'
import { Button } from '../button'
import { body, cell, day, grid, header, heading, root, weekday } from './calendar.css.ts'

const CalendarContext = createContext<{ months: Accessor<number> }>({ months: () => 1 })

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never

/**
 * A month grid of days that selects one date, several, or a range, on Kobalte's
 * Calendar (`https://kobalte.dev/docs/core/components/calendar`) with the look of
 * Reshaped's Calendar (`https://www.reshaped.so/docs/components/calendar`).
 * State comes from Kobalte and holds native `Date` objects: `selectionMode`
 * (`single`, `multiple`, `range`) decides the shape of `value`, `defaultValue`,
 * and `onChange`; `minValue`, `maxValue`, `isDateUnavailable`, `disabled`,
 * `readOnly`, `validationState`, `focusedValue`, and `locale` are Kobalte's. The
 * first weekday, the month and weekday names, and the reading direction follow the
 * locale (the `locale` prop, or the ambient one). The arrow keys move by a day or a
 * week, `PageUp` and `PageDown` by a month (with `Shift`, a year), `Home` and `End`
 * to the ends of the month, `Enter` and `Space` select, and `Escape` cancels a
 * range in progress. Without children it draws the header and the months; the
 * parts replace that layout. Visible months are `monthsToRender`; Kobalte's
 * `visibleDuration` is left out.
 */
export type CalendarProps = DistributiveOmit<CalendarRootOptions, 'visibleDuration'> &
  Omit<JSX.HTMLAttributes<HTMLDivElement>, keyof CalendarRootOptions | 'children'> & {
    /** Months shown at once, side by side while there is room. @default 1 */
    monthsToRender?: number
    /** Replaces the default layout: `Calendar.Header`, `Calendar.Body`. */
    children?: JSX.Element
  }

function CalendarRoot(props: CalendarProps) {
  const rest = omit(props, 'monthsToRender', 'children', 'class') as CalendarRootOptions
  const months = () => props.monthsToRender ?? 1

  return (
    <CalendarContext value={{ months }}>
      <KCalendar
        {...rest}
        visibleDuration={{ months: months() }}
        data-selection-mode={props.selectionMode ?? 'single'}
        class={[root, props.class]}
      >
        <Show
          when={props.children}
          fallback={
            <>
              <CalendarHeader />
              <CalendarBody />
            </>
          }
        >
          {props.children}
        </Show>
      </KCalendar>
    </CalendarContext>
  )
}

/** The default header holds the previous button, the heading, and the next button. It is a `div`, not Kobalte's `header`. */
function CalendarHeader(props: ComponentProps<typeof KCalendar.Header>) {
  const rest = omit(props, 'class', 'children')

  return (
    /** Kobalte renders a `<header>`, which is a banner landmark when it sits outside a section: two calendars, or one next to the page header, break the landmark rules. */
    <KCalendar.Header as='div' {...rest} class={[header, props.class]}>
      <Show
        when={props.children}
        fallback={
          <>
            <CalendarPrevTrigger />
            <CalendarHeading />
            <CalendarNextTrigger />
          </>
        }
      >
        {props.children}
      </Show>
    </KCalendar.Header>
  )
}

function CalendarHeading(props: ComponentProps<typeof KCalendar.Heading>) {
  const rest = omit(props, 'class')

  return <KCalendar.Heading {...rest} class={[heading, props.class]} />
}

/** A ghost icon Button; its label is Kobalte's `translations.previous`. */
function CalendarPrevTrigger(props: ComponentProps<typeof KCalendar.PrevTrigger>) {
  return <KCalendar.PrevTrigger as={Button} variant='ghost' icon={IconChevronLeft} {...props} />
}

/** A ghost icon Button; its label is Kobalte's `translations.next`. */
function CalendarNextTrigger(props: ComponentProps<typeof KCalendar.NextTrigger>) {
  return <KCalendar.NextTrigger as={Button} variant='ghost' icon={IconChevronRight} {...props} />
}

/** One month: the weekday names and the weeks of days. `offset` shifts it by whole months. */
function CalendarMonth(props: { offset: number }) {
  return (
    <KCalendar.Grid class={grid} offset={{ months: props.offset }}>
      <KCalendar.GridHeader>
        <KCalendar.GridHeaderRow>
          {(weekDay) => (
            <KCalendar.GridHeaderCell class={weekday}>{weekDay()}</KCalendar.GridHeaderCell>
          )}
        </KCalendar.GridHeaderRow>
      </KCalendar.GridHeader>
      <KCalendar.GridBody>
        {(weekIndex) => (
          <KCalendar.GridBodyRow weekIndex={weekIndex()}>
            {(date) => (
              <Show when={date()} fallback={<td class={cell} />}>
                {(value) => (
                  <KCalendar.GridBodyCell date={value()} class={cell}>
                    <KCalendar.GridBodyCellTrigger class={day} />
                  </KCalendar.GridBodyCell>
                )}
              </Show>
            )}
          </KCalendar.GridBodyRow>
        )}
      </KCalendar.GridBody>
    </KCalendar.Grid>
  )
}

/** The default body draws `monthsToRender` months. */
function CalendarBody(props: ComponentProps<typeof KCalendar.Body>) {
  const context = useContext(CalendarContext)
  const rest = omit(props, 'class', 'children')

  return (
    <KCalendar.Body {...rest} class={[body, props.class]}>
      <Show
        when={props.children}
        fallback={
          <Repeat count={context.months()}>{(index) => <CalendarMonth offset={index} />}</Repeat>
        }
      >
        {props.children}
      </Show>
    </KCalendar.Body>
  )
}

export const Calendar = Object.assign(CalendarRoot, {
  Header: CalendarHeader,
  Heading: CalendarHeading,
  PrevTrigger: CalendarPrevTrigger,
  NextTrigger: CalendarNextTrigger,
  Body: CalendarBody,
  Month: CalendarMonth
})
