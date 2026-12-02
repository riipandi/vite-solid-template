import { Accordion as KAccordion } from '@kobalte/core/accordion'
import { createContext, omit, useContext } from 'solid-js'
import type { Accessor, ComponentProps } from 'solid-js'
import IconChevronDown from '~icons/keyline-icons/chevron-down'
import { Icon } from '#/components/extra/icon'
import { content } from '../collapsible/collapsible.css.ts'
import { chevron, header, item, panel, trigger, triggerText } from './accordion.css.ts'

export type AccordionIconPosition = 'start' | 'end'

const AccordionContext = createContext<{ iconPosition: Accessor<AccordionIconPosition> }>({
  iconPosition: () => 'end'
})

/**
 * Sections that open and close, on Kobalte's Accordion
 * (`https://kobalte.dev/docs/core/components/accordion`) with the look of Reshaped's
 * Accordion (`https://www.reshaped.so/docs/components/accordion`). State comes from
 * Kobalte: `value` and `defaultValue` (the open items, a list) with
 * `onChange(values)`, `multiple`, `collapsible`. Anatomy: `Accordion.Item`
 * (`value`, `disabled`) with `.Header` (an `h3`; use `as` for another level),
 * `.Trigger`, and `.Content`. Space and Enter toggle the focused trigger; the
 * arrow keys, Home, and End move focus between triggers.
 */
export type AccordionProps = ComponentProps<typeof KAccordion> & {
  /** Which side of the title the chevron sits on. @default 'end' */
  iconPosition?: AccordionIconPosition
}

function AccordionRoot(props: AccordionProps) {
  const rest = omit(props, 'iconPosition')

  return (
    <AccordionContext value={{ iconPosition: () => props.iconPosition ?? 'end' }}>
      <KAccordion {...rest} />
    </AccordionContext>
  )
}

function AccordionItem(props: ComponentProps<typeof KAccordion.Item>) {
  const rest = omit(props, 'class')

  return <KAccordion.Item {...rest} class={[item, props.class]} />
}

function AccordionHeader(props: ComponentProps<typeof KAccordion.Header>) {
  const rest = omit(props, 'class')

  return <KAccordion.Header {...rest} class={[header, props.class]} />
}

/** The row that opens the item: the title, and a chevron that turns. */
function AccordionTrigger(props: ComponentProps<typeof KAccordion.Trigger>) {
  const context = useContext(AccordionContext)
  const rest = omit(props, 'class', 'children')

  return (
    <KAccordion.Trigger
      {...rest}
      class={[trigger, props.class]}
      data-start={context.iconPosition() === 'start' ? '' : undefined}
    >
      <span class={triggerText}>{props.children}</span>
      <Icon svg={IconChevronDown} size={4} class={chevron} />
    </KAccordion.Trigger>
  )
}

function AccordionContent(props: ComponentProps<typeof KAccordion.Content>) {
  const rest = omit(props, 'class', 'children')

  return (
    <KAccordion.Content {...rest} class={[content, props.class]}>
      <div class={panel}>{props.children}</div>
    </KAccordion.Content>
  )
}

export const Accordion = Object.assign(AccordionRoot, {
  Item: AccordionItem,
  Header: AccordionHeader,
  Trigger: AccordionTrigger,
  Content: AccordionContent
})
