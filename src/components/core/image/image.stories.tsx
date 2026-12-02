import { For } from 'solid-js'
import { expect, waitFor } from 'storybook/test'
import { Text } from '#/components/extra/text'
import { View } from '#/components/extra/view'
import { picture } from '#/fixtures/pictures.ts'
import preview from '../../../../.storybook/preview.tsx'
import { Image } from './image'
import type { ImageBorderRadius } from './image'

const radii: ImageBorderRadius[] = ['small', 'medium', 'large', 'circular']
const louvre = picture('royalblue', 'coral')

const meta = preview.meta({
  title: 'Core Components/Image',
  component: Image,
  tags: ['autodocs'],
  args: { src: louvre, alt: 'The Louvre pyramid at dusk', width: 40 },
  argTypes: {
    borderRadius: { control: 'inline-radio', options: radii },
    displayMode: { control: 'inline-radio', options: ['cover', 'contain'] },
    width: { control: 'text' },
    height: { control: 'text' },
    fallback: { control: false }
  }
})

/** Every visual prop is a control; the other stories pin one prop at a time. */
export const Playground = meta.story({
  args: { height: 30, borderRadius: 'medium', displayMode: 'cover' },
  parameters: {
    controls: {
      disable: false,
      include: ['src', 'alt', 'width', 'height', 'aspectRatio', 'borderRadius', 'displayMode']
    }
  }
})

export const BorderRadius = meta.story({
  render: () => (
    <View direction='row' gap={3}>
      <For each={radii}>
        {(radius) => (
          <Image
            src={louvre}
            alt={`${radius} corners`}
            width={16}
            height={16}
            borderRadius={radius}
          />
        )}
      </For>
    </View>
  )
})

export const AspectRatio = meta.story({
  render: () => (
    <View gap={3}>
      <Image src={louvre} alt='Square' width={30} aspectRatio={1} />
      <Image src={louvre} alt='Wide' width={30} aspectRatio={16 / 9} />
    </View>
  )
})

/** `cover` crops the picture to fill the box; `contain` shows all of it. */
export const DisplayMode = meta.story({
  render: () => (
    <View direction='row' gap={3}>
      <For each={['cover', 'contain'] as const}>
        {(mode) => (
          <View gap={1}>
            <Image src={louvre} alt={mode} width={24} height={24} displayMode={mode} />
            <Text variant='paragraph.xsmall' color='neutralFaded'>
              {mode}
            </Text>
          </View>
        )}
      </For>
    </View>
  )
})

/** A picture that fails to load swaps to the fallback: an element, a replacement URL, or an empty panel. */
export const Fallback = meta.story({
  render: () => (
    <View direction='row' gap={3}>
      <Image
        src='data:image/png;base64,AAAA'
        alt='Hermione Granger'
        width={24}
        height={24}
        fallback={<Text variant='label.small'>HG</Text>}
      />
      <Image
        src='data:image/png;base64,AAAA'
        alt='Hogwarts at night'
        width={24}
        height={24}
        fallback={picture('black', 'darkolivegreen')}
      />
      <Image alt='' width={24} height={24} borderRadius='large' fallback />
    </View>
  ),
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getByText('HG')).toBeInTheDocument())
    await expect(canvas.getByRole('img', { name: 'Hogwarts at night' })).toBeInTheDocument()
  }
})
