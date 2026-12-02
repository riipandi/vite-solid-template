import { Image as KImage } from '@kobalte/core/image'
import type { JSX } from '@solidjs/web'
import { createSignal, omit, Show } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import { Icon } from '#/components/extra/icon'
import type { IconGlyph } from '#/components/extra/icon'
import { unit } from '#/styles/tokens.css.ts'
import type { ColorRole } from '#/styles/types.ts'
import {
  avatar,
  avatarFallback,
  avatarImage,
  fallback as fallbackStyle,
  image
} from './image.css.ts'
import type { ImageVariants } from './image.css.ts'

type Size = string | number

export type ImageBorderRadius = NonNullable<ImageVariants['borderRadius']>

/** A number is a multiple of the base unit, a string is a CSS length. */
const size = (value: Size | undefined) =>
  typeof value === 'number' ? `calc(${unit.x1} * ${value})` : value

/**
 * A picture that keeps its box and shows a fallback when it fails to load or
 * has no `src`. It is a plain `<img>` like Reshaped's Image
 * (`https://www.reshaped.so/docs/components/image`), not Kobalte's: Kobalte's
 * Image is the avatar primitive, used by `Avatar`. Without `alt` the picture is
 * presentational.
 */
export type ImageProps = Omit<
  JSX.ImgHTMLAttributes<HTMLImageElement>,
  'width' | 'height' | 'style'
> & {
  /** Literal CSS value or a number of units. */
  width?: Size
  height?: Size
  maxWidth?: Size
  /** Width divided by height. */
  aspectRatio?: number
  borderRadius?: ImageBorderRadius
  /** @default 'cover' */
  displayMode?: 'cover' | 'contain'
  /**
   * Shown when the picture fails or `src` is missing: a string is the URL of a
   * replacement picture, an element replaces the box, and `true` draws an empty panel.
   */
  fallback?: string | boolean | JSX.Element
  style?: JSX.CSSProperties
}

export function Image(props: ImageProps) {
  const rest = omit(
    props,
    'width',
    'height',
    'maxWidth',
    'aspectRatio',
    'borderRadius',
    'displayMode',
    'fallback',
    'class',
    'style',
    'src',
    'alt',
    'onError'
  )
  /** The `src` that failed, so a new `src` gets a fresh try without an effect. */
  const [failed, setFailed] = createSignal<string>()
  const src = () => (typeof props.src === 'string' ? props.src : undefined)
  const broken = () => (failed() === src() || !src()) && Boolean(props.fallback)
  /** A string fallback is a replacement picture; anything else replaces the box. */
  const panel = () => broken() && typeof props.fallback !== 'string'
  const source = () =>
    broken() && typeof props.fallback === 'string' ? props.fallback : (src() ?? '')

  const style = (): JSX.CSSProperties => ({
    width: size(props.width),
    height: size(props.height),
    'max-width': size(props.maxWidth),
    'aspect-ratio': props.aspectRatio === undefined ? undefined : String(props.aspectRatio),
    ...props.style
  })

  return (
    <Show
      when={!panel()}
      fallback={
        <div
          class={[fallbackStyle({ borderRadius: props.borderRadius }), props.class]}
          style={style()}
        >
          {props.fallback === true ? undefined : (props.fallback as JSX.Element)}
        </div>
      }
    >
      <img
        {...rest}
        src={source()}
        alt={props.alt ?? ''}
        role={props.alt ? undefined : 'presentation'}
        class={[
          image({ borderRadius: props.borderRadius, displayMode: props.displayMode }),
          props.class
        ]}
        style={style()}
        onError={(event) => {
          setFailed(src())
          if (typeof props.onError === 'function') props.onError(event)
        }}
      />
    </Show>
  )
}

export type AvatarColor = ColorRole

/**
 * A person or a thing as a picture, initials, or a glyph, on Kobalte's Image
 * (`https://kobalte.dev/docs/core/components/image`) with the look of Reshaped's
 * Avatar (`https://www.reshaped.so/docs/components/avatar`). The initials or the
 * glyph show until the picture loads and when it fails.
 */
export type AvatarProps = Omit<ComponentProps<typeof KImage>, 'color' | 'children'> & {
  src?: string
  /** Alt text of the picture; without it the picture is presentational. */
  alt?: string
  /** Shown when there is no picture. */
  initials?: string
  /** Shown when there is no picture and no initials. */
  icon?: IconGlyph
  /** In multiples of the base unit. @default 12 */
  size?: number
  /** Rounded square instead of a circle. */
  squared?: boolean
  /** @default 'solid' */
  variant?: 'solid' | 'faded'
  /** @default 'neutral' */
  color?: AvatarColor
}

/** A squared avatar rounds more as it grows. */
const squaredRadius = (units: number): ImageBorderRadius =>
  units >= 20 ? 'large' : units >= 9 ? 'medium' : 'small'

export function Avatar(props: AvatarProps) {
  const rest = omit(
    props,
    'src',
    'alt',
    'initials',
    'icon',
    'size',
    'squared',
    'variant',
    'color',
    'class',
    'style',
    'onLoadingStatusChange'
  )
  const [loaded, setLoaded] = createSignal(false)
  const units = () => props.size ?? 12

  return (
    <KImage
      {...rest}
      class={[
        avatar({
          variant: props.variant,
          color: props.color,
          shape: props.squared ? squaredRadius(units()) : 'circular'
        }),
        props.class
      ]}
      style={{
        width: size(units()),
        'font-size': `calc(${size(units())} / 3)`,
        ...(typeof props.style === 'object' ? props.style : {})
      }}
      data-loaded={loaded() ? '' : undefined}
      onLoadingStatusChange={(status) => {
        setLoaded(status === 'loaded')
        props.onLoadingStatusChange?.(status)
      }}
    >
      <Show when={props.src}>
        <KImage.Img
          src={props.src}
          alt={props.alt ?? ''}
          role={props.alt ? undefined : 'presentation'}
          class={avatarImage}
        />
      </Show>
      <KImage.Fallback class={avatarFallback}>
        <Show when={props.icon && !props.initials} fallback={props.initials}>
          <Icon svg={props.icon!} size={Math.ceil(units() * 0.4)} />
        </Show>
      </KImage.Fallback>
    </KImage>
  )
}
