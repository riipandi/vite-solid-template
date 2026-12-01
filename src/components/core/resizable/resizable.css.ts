import { style } from '@vanilla-extract/css'
import { colors } from '#/styles/colors.css.ts'
import { duration, easing, radius, stroke, unit, zIndex } from '#/styles/tokens.css.ts'

/**
 * Resizable styles. The handle is a zero-width flex item: `::after` draws the
 * line and `::before` widens the grab area to six units. A `bordered` root
 * draws a one-pixel line that darkens when the handle is active; a
 * `borderless` one draws a four-unit line that only appears then. Kobalte sets
 * `[data-active]` (hover, focus, or drag), `[data-dragging]`, and
 * `[data-orientation]` on the handle; the root carries `[data-variant]`.
 * Keyboard focus turns the line primary.
 */

export const root = style({ isolation: 'isolate' })

export const panel = style({ minWidth: 0, minHeight: 0 })

const active = '&[data-active], &[data-dragging]'

export const handle = style({
  zIndex: zIndex.relative,
  padding: 0,
  border: 'none',
  background: 'none',
  outline: 'none',
  selectors: {
    '&::before, &::after': { content: '""', position: 'absolute', borderRadius: radius.circular },
    '&::after': {
      transitionProperty: 'opacity, background-color',
      transitionDuration: duration.fast,
      transitionTimingFunction: easing.standard
    },
    '&[data-orientation="horizontal"]': { cursor: 'ew-resize' },
    '&[data-orientation="horizontal"]::before, &[data-orientation="horizontal"]::after': {
      insetBlock: 0,
      insetInlineStart: '50%',
      transform: 'translateX(-50%)'
    },
    '&[data-orientation="horizontal"]::before': { width: unit.x6 },
    '&[data-orientation="vertical"]': { cursor: 'ns-resize' },
    '&[data-orientation="vertical"]::before, &[data-orientation="vertical"]::after': {
      insetInline: 0,
      insetBlockStart: '50%',
      transform: 'translateY(-50%)'
    },
    '&[data-orientation="vertical"]::before': { height: unit.x6 },

    '[data-variant="bordered"] > &::after': { backgroundColor: colors.border.neutralFaded },
    '[data-variant="bordered"] > &[data-orientation="horizontal"]::after': { width: stroke.thin },
    '[data-variant="bordered"] > &[data-orientation="vertical"]::after': { height: stroke.thin },

    '[data-variant="borderless"] > &::after': {
      backgroundColor: colors.border.neutral,
      opacity: 0
    },
    '[data-variant="borderless"] > &[data-orientation="horizontal"]::after': { width: unit.x1 },
    '[data-variant="borderless"] > &[data-orientation="vertical"]::after': { height: unit.x1 },

    [`[data-variant="bordered"] > ${active}::after`]: { backgroundColor: colors.border.neutral },
    [`[data-variant="borderless"] > ${active}::after`]: { opacity: 0.6 },
    '[data-variant] > &:focus-visible::after': {
      backgroundColor: colors.border.primary,
      opacity: 1
    }
  }
})
