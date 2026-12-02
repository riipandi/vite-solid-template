import { For } from 'solid-js'
import { Text } from '#/components/extra/text'
import { View } from '#/components/extra/view'
import preview from '../../.storybook/preview.tsx'
import type { ControlSize } from './types.ts'
import { control, field, menuItem, surface } from './utils.css.ts'

const sizes: ControlSize[] = ['small', 'medium', 'large', 'xlarge']

/**
 * The shared recipes in `src/styles/utils.css.ts`, drawn on bare elements. A
 * component applies a recipe to the element that draws its box; these stories
 * are where the looks are checked in light and dark mode before any component
 * wears them.
 */
const meta = preview.meta({ title: 'Foundations/Recipes' })

/** A text control per size and variant, with the invalid and disabled states Kobalte sets. */
export const Control = meta.story({
  render: () => (
    <View gap={4}>
      <For each={sizes}>
        {(size) => (
          <View gap={2}>
            <Text variant='label.small' color='neutralFaded'>
              {size}
            </Text>
            <View direction='row' gap={3} wrap align='center'>
              <input
                class={control({ size })}
                aria-label={`Outline ${size}`}
                value='Robert Langdon'
              />
              <input
                class={control({ size, variant: 'faded' })}
                aria-label={`Faded ${size}`}
                value='Vittoria Vetra'
              />
              <input
                class={control({ size })}
                aria-label={`Invalid ${size}`}
                aria-invalid='true'
                data-invalid=''
                value='Leigh Teabing'
              />
              <input
                class={control({ size })}
                aria-label={`Disabled ${size}`}
                disabled
                data-disabled=''
                value='Katherine Solomon'
              />
            </View>
          </View>
        )}
      </For>
    </View>
  )
})

/** Label, description, and error message, around a control, at the medium and large sizes. */
export const Field = meta.story({
  render: () => (
    <View gap={6}>
      <For each={['medium', 'large'] as const}>
        {(size) => (
          <View gap={0} class={field.root[size]}>
            <label for={`patronus-${size}`} class={field.label[size]} data-required=''>
              Patronus ({size})
            </label>
            <input
              id={`patronus-${size}`}
              class={control({ size })}
              aria-describedby={`patronus-${size}-hint patronus-${size}-error`}
              aria-invalid='true'
              data-invalid=''
              value='Phoenix'
            />
            <div id={`patronus-${size}-hint`} class={field.description[size]}>
              The animal Dumbledore's Order would recognise.
            </div>
            <div id={`patronus-${size}-error`} class={field.errorMessage[size]}>
              Minerva McGonagall reports a Patronus must be a real creature.
            </div>
          </View>
        )}
      </For>
      <View class={field.root.medium}>
        <label for='patronus-disabled' class={field.label.medium} data-disabled=''>
          Boggart
        </label>
        <input
          id='patronus-disabled'
          class={control()}
          disabled
          data-disabled=''
          value='Riddikulus'
        />
      </View>
    </View>
  )
})

/** Elevation, radius, and the inverted variant: a tooltip draws in the other colour mode. */
export const Surface = meta.story({
  render: () => (
    <View gap={4}>
      <For each={['base', 'raised', 'overlay'] as const}>
        {(elevation) => (
          <div class={surface({ elevation, rounded: 'large' })}>
            <View padding={4}>
              <Text variant='label.small'>{elevation}: The Louvre after closing time</Text>
            </View>
          </div>
        )}
      </For>
      <View direction='row' gap={3} wrap>
        <For each={['small', 'medium', 'large'] as const}>
          {(rounded) => (
            <div class={surface({ rounded })}>
              <View padding={3}>
                <Text variant='label.xsmall'>{rounded}</Text>
              </View>
            </div>
          )}
        </For>
      </View>
      <div class={surface({ inverted: true, rounded: 'small' })}>
        <View paddingBlock={1} paddingInline={2}>
          <Text variant='paragraph.xsmall'>Inverted: Diagon Alley is closed for the night</Text>
        </View>
      </div>
    </View>
  )
})

/** A menu row per size and colour, with highlighted, selected, checked, and disabled rows. */
export const MenuItem = meta.story({
  render: () => (
    <View gap={4}>
      <For each={['small', 'medium', 'large'] as const}>
        {(size) => (
          <div class={surface({ rounded: 'medium' })} role='menu' aria-label={`${size} menu`}>
            <View padding={1} gap={1}>
              <div role='menuitem' class={menuItem({ size })}>
                Open the Chamber of Secrets
              </div>
              <div role='menuitem' class={menuItem({ size })} data-highlighted=''>
                Highlighted by pointer or keyboard
              </div>
              <div role='menuitem' class={menuItem({ size, color: 'primary' })} data-selected=''>
                Selected option: Gryffindor
              </div>
              <div
                role='menuitemradio'
                aria-checked='true'
                class={menuItem({ size })}
                data-checked=''
              >
                Checked row: no fill, the indicator shows it
              </div>
              <div
                role='menuitem'
                class={menuItem({ size, color: 'critical' })}
                data-highlighted=''
              >
                Leave Hogwarts
              </div>
              <div role='menuitem' class={menuItem({ size })} aria-disabled='true' data-disabled=''>
                Disabled: Restricted Section
              </div>
            </View>
          </div>
        )}
      </For>
    </View>
  )
})
