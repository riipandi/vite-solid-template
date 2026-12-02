import { Tooltip as KTooltip } from '@kobalte/core/tooltip'
import { omit } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import { surface } from '#/styles/utils.css.ts'
import { placementOf } from '../popover/position.ts'
import type { FloatingPosition } from '../popover/position.ts'
import { content } from './tooltip.css.ts'

/**
 * A short label for a control, on Kobalte's Tooltip
 * (`https://kobalte.dev/docs/core/components/tooltip`) with the look of Reshaped's
 * Tooltip (`https://www.reshaped.so/docs/components/tooltip`). It opens on hover
 * and keyboard focus and closes on `Escape`, a click, or a scroll; a touch does
 * not open it, since a tap runs the trigger's action. The delays are Reshaped's
 * (600 ms to open, 500 ms to skip the delay for a neighbour), and Kobalte's
 * shared timer gives a group of triggers the instant hand-over. Write the text as
 * the children of `Tooltip.Content`, which renders its own portal.
 */
export type TooltipProps = Omit<ComponentProps<typeof KTooltip>, 'placement'> & {
  /** Where the bubble opens. It flips when it would leave the viewport. @default 'bottom' */
  position?: FloatingPosition
}

function TooltipRoot(props: TooltipProps) {
  const rest = omit(props, 'position')

  return (
    <KTooltip
      gutter={6}
      openDelay={600}
      skipDelayDuration={500}
      {...rest}
      placement={placementOf(props.position ?? 'bottom')}
    />
  )
}

/** Kobalte's trigger: a `button` unless `as` says otherwise (wrap a Button with `as={Button}`). */
const TooltipTrigger = KTooltip.Trigger

function TooltipContent(props: ComponentProps<typeof KTooltip.Content>) {
  return (
    <KTooltip.Portal>
      <KTooltip.Content
        {...props}
        class={[surface({ rounded: 'small', inverted: true }), content, props.class]}
      />
    </KTooltip.Portal>
  )
}

export const Tooltip = Object.assign(TooltipRoot, {
  Trigger: TooltipTrigger,
  Content: TooltipContent
})
