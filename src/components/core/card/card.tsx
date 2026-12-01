import { Button as KButton } from '@kobalte/core/button'
import { Card as KCard } from '@kobalte/core/card'
import { Link as KLink } from '@kobalte/core/link'
import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import { View } from '#/components/extra/view'
import type { ViewOptions } from '#/components/extra/view'
import { surface } from '#/styles/utils.css.ts'
import { card, content, description, footer, header, headerAction, title } from './card.css.ts'

type CardLayout = Pick<ViewOptions, 'padding' | 'direction' | 'gap' | 'align' | 'justify'>

/**
 * A raised box that groups content, on Kobalte's Card
 * (`https://kobalte.dev/docs/core/components/card`) with the look of Reshaped's Card
 * (`https://www.reshaped.so/docs/components/card`). `Card.Title` and `Card.Description`
 * name and describe the card for assistive technology; `Card.Header`,
 * `Card.HeaderAction`, and `Card.Footer` arrange them. With `href` the card is
 * a link and with `onClick` a button (Kobalte's Link and Button), so keep a
 * clickable card free of other interactive content.
 */
export type CardProps = Omit<ComponentProps<typeof KCard>, 'onClick' | 'children'> &
  CardLayout & {
    /** In units. @default 4 */
    padding?: number
    /** Use the raised elevation: a stronger background and shadow. */
    raised?: boolean
    /** Draw a primary ring, for the card that stands for an active choice. */
    selected?: boolean
    /** @default 'large' */
    borderRadius?: 'small' | 'medium' | 'large'
    /** Navigate on click: renders a link. */
    href?: string
    /** Handle the click: renders a button. */
    onClick?: JSX.EventHandler<HTMLElement, MouseEvent>
    children?: JSX.Element
  }

function CardRoot(props: CardProps) {
  const rest = omit(
    props,
    'padding',
    'direction',
    'gap',
    'align',
    'justify',
    'raised',
    'selected',
    'borderRadius',
    'href',
    'onClick',
    'class',
    'children'
  )
  const actionable = () => Boolean(props.href || props.onClick)

  const root = () => {
    if (props.href) return KLink
    return props.onClick ? KButton : 'div'
  }

  return (
    <KCard
      {...rest}
      as={root()}
      href={props.href}
      onClick={props.onClick}
      class={[
        surface({
          elevation: props.raised ? 'raised' : 'base',
          rounded: props.borderRadius ?? 'large'
        }),
        card,
        props.class
      ]}
      data-actionable={actionable() ? '' : undefined}
      data-selected={props.selected ? '' : undefined}
    >
      <KCard.Content
        as={View}
        class={content}
        padding={props.padding ?? 4}
        direction={props.direction}
        gap={props.gap}
        align={props.align}
        justify={props.justify}
      >
        {props.children}
      </KCard.Content>
    </KCard>
  )
}

function CardHeader(props: ComponentProps<typeof KCard.Header>) {
  const rest = omit(props, 'class')

  return <KCard.Header {...rest} class={[header, props.class]} />
}

function CardHeaderAction(props: ComponentProps<typeof KCard.HeaderAction>) {
  const rest = omit(props, 'class')

  return <KCard.HeaderAction {...rest} class={[headerAction, props.class]} />
}

function CardTitle(props: ComponentProps<typeof KCard.Title>) {
  const rest = omit(props, 'class')

  return <KCard.Title {...rest} class={[title, props.class]} />
}

function CardDescription(props: ComponentProps<typeof KCard.Description>) {
  const rest = omit(props, 'class')

  return <KCard.Description {...rest} class={[description, props.class]} />
}

function CardFooter(props: ComponentProps<typeof KCard.Footer>) {
  const rest = omit(props, 'class')

  return <KCard.Footer {...rest} class={[footer, props.class]} />
}

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  HeaderAction: CardHeaderAction,
  Title: CardTitle,
  Description: CardDescription,
  Footer: CardFooter
})
