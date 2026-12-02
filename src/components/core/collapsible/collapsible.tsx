import { Collapsible as KCollapsible } from '@kobalte/core/collapsible'
import { omit } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import { Button } from '../button'
import type { ButtonProps } from '../button'
import { content } from './collapsible.css.ts'

/**
 * Content that opens and closes, on Kobalte's Collapsible
 * (`https://kobalte.dev/docs/core/components/collapsible`) with the height
 * animation of Reshaped's Expandable
 * (`https://www.reshaped.so/docs/components/expandable`). State comes from
 * Kobalte: `open` and `defaultOpen` with `onOpenChange(open)`, `disabled`.
 * Anatomy: `Collapsible.Trigger` (a Button; Space and Enter toggle it) and
 * `Collapsible.Content`. The content slides open by height with a fade and
 * closes at once, since Kobalte unmounts it on close; reduced motion removes the
 * animation.
 */
export type CollapsibleProps = ComponentProps<typeof KCollapsible>

function CollapsibleRoot(props: CollapsibleProps) {
  return <KCollapsible {...props} />
}

/** A Button that opens and closes the content; it takes every Button prop, and is a ghost by default. */
export type CollapsibleTriggerProps = Omit<ButtonProps, 'href'>

function CollapsibleTrigger(props: CollapsibleTriggerProps) {
  return <KCollapsible.Trigger as={Button} variant='ghost' {...props} />
}

function CollapsibleContent(props: ComponentProps<typeof KCollapsible.Content>) {
  const rest = omit(props, 'class')

  return <KCollapsible.Content {...rest} class={[content, props.class]} />
}

export const Collapsible = Object.assign(CollapsibleRoot, {
  Trigger: CollapsibleTrigger,
  Content: CollapsibleContent
})
