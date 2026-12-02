import { Tabs as KTabs } from '@kobalte/core/tabs'
import { createContext, omit, useContext } from 'solid-js'
import type { Accessor, ComponentProps } from 'solid-js'
import { indicator, list, panel, trigger } from './tabs.css.ts'

export type TabsVariant = 'bordered' | 'borderless' | 'pills' | 'pills-raised'
export type TabsSize = 'small' | 'medium' | 'large'
export type TabsDirection = 'row' | 'column'

type TabsContextValue = {
  variant: Accessor<TabsVariant>
  size: Accessor<TabsSize>
  direction: Accessor<TabsDirection>
  equal: Accessor<boolean>
}

const TabsContext = createContext<TabsContextValue>({
  variant: () => 'bordered',
  size: () => 'medium',
  direction: () => 'row',
  equal: () => false
})

/**
 * Panels switched by a list of triggers, on Kobalte's Tabs
 * (`https://kobalte.dev/docs/core/components/tabs`) with the look of Reshaped's
 * Tabs (`https://www.reshaped.so/docs/components/tabs`). State comes from Kobalte:
 * `value` and `defaultValue` with `onChange(value)`, `activationMode`
 * (`automatic` by default: the arrow keys select as they move), `disabled`.
 * `direction` lays the list out as a row or a column and sets Kobalte's
 * `orientation`. Anatomy: `Tabs.List` (draws the sliding indicator itself),
 * `Tabs.Trigger` (`value`, `disabled`), `Tabs.Content` (`value`).
 */
export type TabsProps = Omit<ComponentProps<typeof KTabs>, 'orientation'> & {
  /** @default 'bordered' */
  variant?: TabsVariant
  /** @default 'medium' */
  size?: TabsSize
  /** @default 'row' */
  direction?: TabsDirection
  /** `equal` stretches the triggers to share the list's width. */
  itemWidth?: 'equal'
}

function TabsRoot(props: TabsProps) {
  const rest = omit(props, 'variant', 'size', 'direction', 'itemWidth')
  const direction = () => props.direction ?? 'row'

  return (
    <TabsContext
      value={{
        variant: () => props.variant ?? 'bordered',
        size: () => props.size ?? 'medium',
        direction,
        equal: () => props.itemWidth === 'equal'
      }}
    >
      <KTabs {...rest} orientation={direction() === 'row' ? 'horizontal' : 'vertical'} />
    </TabsContext>
  )
}

function TabsList(props: ComponentProps<typeof KTabs.List>) {
  const context = useContext(TabsContext)
  const rest = omit(props, 'class', 'children')

  return (
    <KTabs.List
      {...rest}
      class={[
        list({
          variant: context.variant(),
          direction: context.direction(),
          itemWidth: context.equal() ? 'equal' : 'auto'
        }),
        props.class
      ]}
    >
      <KTabs.Indicator
        class={indicator({ variant: context.variant(), direction: context.direction() })}
      />
      {props.children}
    </KTabs.List>
  )
}

function TabsTrigger(props: ComponentProps<typeof KTabs.Trigger>) {
  const context = useContext(TabsContext)
  const rest = omit(props, 'class')

  return (
    <KTabs.Trigger
      {...rest}
      class={[
        trigger({
          size: context.size(),
          variant: context.variant(),
          direction: context.direction(),
          itemWidth: context.equal() ? 'equal' : 'auto'
        }),
        props.class
      ]}
    />
  )
}

function TabsContent(props: ComponentProps<typeof KTabs.Content>) {
  const rest = omit(props, 'class')

  return <KTabs.Content {...rest} class={[panel, props.class]} />
}

export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent
})
