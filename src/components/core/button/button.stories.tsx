import { For } from 'solid-js'
import { expect, fn } from 'storybook/test'
import { Text } from '#/components/extra/text'
import { View } from '#/components/extra/view'
import preview from '../../../../.storybook/preview.tsx'
import { Button } from './button'
import type { ButtonColor, ButtonSize, ButtonVariant } from './button'

const variants: ButtonVariant[] = ['solid', 'outline', 'ghost']
const colors: ButtonColor[] = ['neutral', 'primary', 'critical', 'positive', 'warning', 'inherit']
const sizes: ButtonSize[] = ['small', 'medium', 'large', 'xlarge']

function KeyIcon() {
  return (
    <svg
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      stroke-width='2'
      stroke-linecap='round'
      stroke-linejoin='round'
    >
      <circle cx='8' cy='15' r='4' />
      <path d='M11 12l9-9M16 7l3 3' />
    </svg>
  )
}

const meta = preview.meta({
  title: 'Core/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Decode the cryptex' },
  argTypes: {
    variant: { control: 'inline-radio', options: variants },
    color: { control: 'select', options: [...colors, 'media'] },
    size: { control: 'inline-radio', options: sizes },
    onClick: { control: false },
    icon: { control: false },
    endIcon: { control: false }
  }
})

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { variant: 'solid', color: 'neutral', size: 'medium' },
  parameters: {
    controls: {
      disable: false,
      include: [
        'children',
        'variant',
        'color',
        'size',
        'rounded',
        'raised',
        'fullWidth',
        'highlighted',
        'loading',
        'disabled',
        'href'
      ]
    }
  }
})

export const Variants = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <For each={variants}>{(variant) => <Button variant={variant}>{variant}</Button>}</For>
    </View>
  )
})

export const Colors = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <For each={colors}>{(color) => <Button color={color}>{color}</Button>}</For>
    </View>
  )
})

/** `media` sits on images and video, so it is shown on a dark backdrop. */
export const OnMedia = meta.story({
  render: () => (
    <View backgroundColor='black' borderRadius='medium' padding={4}>
      <View direction='row' gap={3} align='center'>
        <For each={variants}>
          {(variant) => (
            <Button color='media' variant={variant}>
              {variant}
            </Button>
          )}
        </For>
      </View>
    </View>
  )
})

export const Sizes = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <For each={sizes}>{(size) => <Button size={size}>{size}</Button>}</For>
    </View>
  )
})

export const Rounded = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <For each={variants}>
        {(variant) => (
          <Button rounded variant={variant}>
            {variant}
          </Button>
        )}
      </For>
    </View>
  )
})

export const Raised = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <For each={['solid', 'outline'] as const}>
        {(variant) => (
          <Button raised variant={variant} color='primary'>
            {variant}
          </Button>
        )}
      </For>
    </View>
  )
})

export const Highlighted = meta.story({
  args: { highlighted: true, children: 'Hover style kept on' }
})

export const Loading = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <For each={variants}>
        {(variant) => (
          <Button loading loadingAriaLabel='Searching the Vatican archives' variant={variant}>
            {variant}
          </Button>
        )}
      </For>
    </View>
  )
})

export const Disabled = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <For each={variants}>
        {(variant) => (
          <Button disabled variant={variant}>
            {variant}
          </Button>
        )}
      </For>
    </View>
  )
})

export const WithIcons = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <Button icon={<KeyIcon />}>Unlock Gringotts vault</Button>
      <Button endIcon={<KeyIcon />}>Unlock Gringotts vault</Button>
      <Button icon={<KeyIcon />} endIcon={<KeyIcon />} variant='outline'>
        Unlock Gringotts vault
      </Button>
    </View>
  )
})

/** Without children the button is square and needs an `aria-label`. */
export const IconOnly = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <For each={sizes}>
        {(size) => (
          <Button size={size} icon={<KeyIcon />} aria-label='Unlock the Priory of Sion vault' />
        )}
      </For>
      <Button rounded variant='outline' icon={<KeyIcon />} aria-label='Unlock the Priory vault' />
    </View>
  )
})

/** `href` renders a link with the same look. */
export const AsLink = meta.story({
  render: () => (
    <View direction='row' gap={3} align='center'>
      <Button href='https://hogwarts.test/great-hall'>Enter the Great Hall</Button>
      <Button href='https://hogwarts.test/great-hall' variant='outline'>
        Enter the Great Hall
      </Button>
      <Button href='https://hogwarts.test/great-hall' disabled>
        Enter the Great Hall
      </Button>
    </View>
  ),
  play: async ({ canvas }) => {
    const links = canvas.getAllByRole('link')
    await expect(links[0]).toHaveAttribute('href', 'https://hogwarts.test/great-hall')
  }
})

export const FullWidth = meta.story({
  args: { fullWidth: true, children: 'Follow the Rose Line' }
})

/** Every variant × colour pair, for the eye check in light and dark mode. */
export const Matrix = meta.story({
  render: () => (
    <View gap={4}>
      <For each={variants}>
        {(variant) => (
          <View gap={2}>
            <Text variant='label.small' color='neutralFaded'>
              {variant}
            </Text>
            <View direction='row' gap={3} align='center'>
              <For each={colors}>
                {(color) => (
                  <Button variant={variant} color={color}>
                    {color}
                  </Button>
                )}
              </For>
              <View backgroundColor='black' borderRadius='medium' padding={1}>
                <Button variant={variant} color='media'>
                  media
                </Button>
              </View>
            </View>
          </View>
        )}
      </For>
    </View>
  )
})

/** Tab reaches the button and the focus ring appears: keyboard focus shows an outline, no focus shows none. */
export const KeyboardFocus = meta.story({
  args: { children: "Open Dumbledore's Pensieve" },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button')
    await expect(getComputedStyle(button).outlineStyle).toBe('none')

    await userEvent.tab()

    await expect(button).toHaveFocus()
    const ring = getComputedStyle(button)
    await expect(ring.outlineStyle).toBe('solid')
    await expect(Number.parseFloat(ring.outlineWidth)).toBeGreaterThan(0)
  }
})

export const ClickCallsHandler = meta.story({
  args: { onClick: fn(), children: 'Cast Expecto Patronum' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Cast Expecto Patronum' }))

    await expect(args.onClick).toHaveBeenCalledTimes(1)
  }
})

/** A disabled or loading button ignores the pointer and the keyboard. */
export const BlockedWhileDisabledOrLoading = meta.story({
  args: { onClick: fn() },
  render: (args) => (
    <View direction='row' gap={3} align='center'>
      <Button disabled onClick={args.onClick}>
        Disabled
      </Button>
      <Button loading loadingAriaLabel='Deciphering the Da Vinci code' onClick={args.onClick}>
        Loading
      </Button>
    </View>
  ),
  play: async ({ args, canvas, userEvent }) => {
    for (const button of canvas.getAllByRole('button')) {
      await expect(button).toBeDisabled()
      await userEvent.click(button)
    }

    await expect(args.onClick).not.toHaveBeenCalled()
  }
})
