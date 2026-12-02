import type { Popover as KPopover } from '@kobalte/core/popover'
import type { ComponentProps } from 'solid-js'

type Placement = NonNullable<ComponentProps<typeof KPopover>['placement']>

/**
 * Where a floating panel opens relative to its trigger, in Reshaped's names.
 * `start` and `end` are the left and right sides: Kobalte's placements are
 * physical, and its positioner flips them for a right-to-left locale itself.
 */
const placements = {
  top: 'top',
  'top-start': 'top-start',
  'top-end': 'top-end',
  bottom: 'bottom',
  'bottom-start': 'bottom-start',
  'bottom-end': 'bottom-end',
  start: 'left',
  'start-top': 'left-start',
  'start-bottom': 'left-end',
  end: 'right',
  'end-top': 'right-start',
  'end-bottom': 'right-end'
} as const satisfies Record<string, Placement>

export type FloatingPosition = keyof typeof placements

/** Kobalte's placement for a Reshaped position. */
export function placementOf(position: FloatingPosition): Placement {
  return placements[position]
}
