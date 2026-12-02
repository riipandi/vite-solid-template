import { Popover as KPopover } from '@kobalte/core/popover'
import { omit } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import IconX from '~icons/keyline-icons/x'
import { unit } from '#/styles/tokens.css.ts'
import { surface } from '#/styles/utils.css.ts'
import type { SurfaceVariants } from '#/styles/utils.css.ts'
import { Button } from '../button'
import type { ButtonProps } from '../button'
import { content, description, heading } from './popover.css.ts'
import { placementOf } from './position.ts'
import type { FloatingPosition } from './position.ts'

export type { FloatingPosition } from './position.ts'

/**
 * A panel that opens from a trigger, on Kobalte's Popover
 * (`https://kobalte.dev/docs/core/components/popover`) with the look of Reshaped's
 * Popover (`https://www.reshaped.so/docs/components/popover`). State comes from
 * Kobalte: `open`, `defaultOpen`, `onOpenChange(open)`, `modal`. The panel is
 * modal by default, as Reshaped's click popover traps focus: focus moves inside,
 * stays there, and returns to the trigger on close, the page behind it is inert
 * and does not scroll, and `Escape` or an outside press closes it. Kobalte's
 * non-modal popover has no focus management (the trigger swallows the pointer
 * focus and nothing moves focus into the panel), so `modal={false}` is for a
 * panel with nothing to focus. `Popover.Content` renders its own portal, so there
 * is no `Popover.Portal` to write.
 */
export type PopoverProps = Omit<ComponentProps<typeof KPopover>, 'placement'> & {
  /** Where the panel opens. It flips when it would leave the viewport. @default 'bottom' */
  position?: FloatingPosition
}

function PopoverRoot(props: PopoverProps) {
  const rest = omit(props, 'position', 'modal')

  return (
    <KPopover
      gutter={8}
      {...rest}
      modal={props.modal ?? true}
      placement={placementOf(props.position ?? 'bottom')}
    />
  )
}

/** Kobalte's trigger rendered as a Button; it takes every Button prop. */
export type PopoverTriggerProps = Omit<ButtonProps, 'href'>

function PopoverTrigger(props: PopoverTriggerProps) {
  return <KPopover.Trigger as={Button} {...props} />
}

export type PopoverContentProps = ComponentProps<typeof KPopover.Content> & {
  /** Panel padding, in units. @default 4 */
  padding?: number
  /** A CSS width; the panel has a content-based width without it. */
  width?: string
  /** @default 'overlay' */
  elevation?: Extract<NonNullable<SurfaceVariants['elevation']>, 'raised' | 'overlay'>
  /** @default 'medium' */
  borderRadius?: 'medium' | 'large'
}

function PopoverContent(props: PopoverContentProps) {
  const rest = omit(props, 'padding', 'width', 'elevation', 'borderRadius', 'class', 'style')

  const sizing = () => ({
    padding: `calc(${unit.x1} * ${props.padding ?? 4})`,
    ...(props.width ? { width: props.width, 'min-width': '0' } : {}),
    ...(typeof props.style === 'object' ? props.style : {})
  })

  return (
    <KPopover.Portal>
      <KPopover.Content
        {...rest}
        class={[
          surface({
            elevation: props.elevation ?? 'overlay',
            rounded: props.borderRadius ?? 'medium'
          }),
          content,
          props.class
        ]}
        style={sizing()}
      />
    </KPopover.Portal>
  )
}

function PopoverTitle(props: ComponentProps<typeof KPopover.Title>) {
  return <KPopover.Title {...props} class={[heading, props.class]} />
}

function PopoverDescription(props: ComponentProps<typeof KPopover.Description>) {
  return <KPopover.Description {...props} class={[description, props.class]} />
}

/** A small ghost icon button that closes the popover; its name is Kobalte's translated "Dismiss". */
function PopoverCloseButton(props: Omit<ButtonProps, 'href' | 'icon' | 'children'>) {
  return <KPopover.CloseButton as={Button} variant='ghost' size='small' icon={IconX} {...props} />
}

export const Popover = Object.assign(PopoverRoot, {
  Trigger: PopoverTrigger,
  Content: PopoverContent,
  Title: PopoverTitle,
  Description: PopoverDescription,
  CloseButton: PopoverCloseButton
})
