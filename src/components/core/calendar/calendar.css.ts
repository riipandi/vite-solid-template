import { componentStateStyles } from '@kobalte/vanilla-extract'
import { style } from '@vanilla-extract/css'
import { colors } from '#/styles/colors.css.ts'
import { duration, easing, label, paragraph, radius, unit } from '#/styles/tokens.css.ts'
import { focusRing } from '#/styles/utils.css.ts'

/**
 * Calendar styles. The header is a row of the heading and two ghost icon
 * buttons; the body holds one grid per month, wrapping on a narrow screen. A
 * day is a rounded button in a table cell: today is bold, a selected day is solid
 * primary, and in a range the days between the ends take a faded fill that is
 * bridged across the gap between cells. Days of the neighbouring months are
 * hidden, as Reshaped's are. State comes from Kobalte's data attributes on the
 * day; keyboard focus is `:focus-visible` on the day, which Kobalte focuses.
 */

const rangeFill = colors.background.neutralHighlightedFaded
const range = '[data-selection-mode="range"]'
const between = '&[data-selected]:not([data-selection-start]):not([data-selection-end])'
const start = '&[data-selection-start]:not([data-selection-end])'
const end = '&[data-selection-end]:not([data-selection-start])'
/** A cell has a neighbour in its row when that neighbour is not a hidden day of another month. */
const hasBefore = 'td:not(:first-child, td:has(> [data-outside-month]) + td)'
const hasAfter = 'td:not(:last-child, :has(+ td > [data-outside-month]))'
/** The days that join the previous or the next cell of their row: between the ends, and each end on its inner side. */
const joinsBefore = [between, end].map((part) => `${range} ${hasBefore} > ${part}`)
const joinsAfter = [between, start].map((part) => `${range} ${hasAfter} > ${part}`)

export const root = style({ display: 'block', width: '100%' })

export const header = style({
  display: 'flex',
  alignItems: 'center',
  gap: unit.x2,
  marginBlockEnd: unit.x2
})

export const heading = style([
  label.medium,
  { flex: '1 1 auto', margin: 0, color: colors.foreground.neutral, textAlign: 'center' }
])

export const body = style({ display: 'flex', flexWrap: 'wrap', gap: unit.x4 })

export const grid = style({
  flex: `1 1 calc(${unit.x1} * 72)`,
  minWidth: 0,
  borderCollapse: 'collapse',
  tableLayout: 'fixed'
})

export const weekday = style([
  paragraph.small,
  {
    paddingBlockEnd: unit.x2,
    color: colors.foreground.neutralFaded,
    fontWeight: 'inherit',
    textAlign: 'center'
  }
])

export const cell = style({ padding: unit.x0_5, textAlign: 'center' })

export const day = style([
  paragraph.small,
  {
    position: 'relative',
    zIndex: 0,
    display: 'block',
    boxSizing: 'border-box',
    padding: unit.x2,
    borderRadius: radius.small,
    color: colors.foreground.neutral,
    cursor: 'pointer',
    userSelect: 'none',
    WebkitTapHighlightColor: 'transparent',
    transition: `background-color ${duration.fast} ${easing.standard}, color ${duration.fast} ${easing.standard}`,
    selectors: {
      '&:focus-visible': focusRing,
      '&[data-today]': { fontWeight: 'bold' },
      '&[data-outside-month]': { visibility: 'hidden' },
      '&[data-selected]': {
        backgroundColor: colors.background.primary,
        color: colors.onBackground.primary
      },
      '&[data-selected][data-invalid]': {
        backgroundColor: colors.background.critical,
        color: colors.onBackground.critical
      },
      '&[data-unavailable]': { textDecoration: 'line-through' },
      '[data-readonly] &': { cursor: 'default' },
      [`${range} ${between}`]: { backgroundColor: rangeFill, color: colors.foreground.neutral },
      /** The ends of a range are square on the side that joins the range, unless the row ends there. */
      [joinsAfter.join(', ')]: { borderStartEndRadius: 0, borderEndEndRadius: 0 },
      [joinsBefore.join(', ')]: { borderStartStartRadius: 0, borderEndStartRadius: 0 },
      /** Bridges the gap between two cells of one range. */
      [joinsBefore.map((selector) => `${selector}::before`).join(', ')]: {
        content: '""',
        position: 'absolute',
        zIndex: -1,
        insetBlock: 0,
        insetInlineStart: `calc(${unit.x1} * -1)`,
        width: unit.x1,
        backgroundColor: rangeFill
      }
    },
    '@media': {
      '(hover: hover) and (pointer: fine)': {
        selectors: {
          '&:hover:not([data-disabled]):not([data-selected])': { backgroundColor: rangeFill }
        }
      }
    }
  },
  componentStateStyles({
    disabled: { color: colors.foreground.disabled, cursor: 'not-allowed' }
  })
])
