import { Skeleton as KSkeleton } from '@kobalte/core/skeleton'
import { omit } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import { unit } from '#/styles/tokens.css.ts'
import { skeleton } from './skeleton.css.ts'
import type { SkeletonVariants } from './skeleton.css.ts'

type Size = string | number

/**
 * A pulsing placeholder for content that is loading. Behaviour comes from
 * Kobalte's Skeleton (`https://kobalte.dev/docs/core/components/skeleton`), the look
 * and the size props from Reshaped's Skeleton
 * (`https://www.reshaped.so/docs/components/skeleton`).
 */
export type SkeletonProps = Omit<
  ComponentProps<typeof KSkeleton>,
  'width' | 'height' | 'radius' | 'circle' | 'style'
> & {
  /** Literal CSS value or a number of units; the block is as wide as its parent by default. */
  width?: Size
  /** Literal CSS value or a number of units. */
  height?: Size
  /** @default 'small' */
  borderRadius?: NonNullable<SkeletonVariants['borderRadius']>
  style?: ComponentProps<typeof KSkeleton>['style']
}

const size = (value: Size | undefined) =>
  typeof value === 'number' ? `calc(${unit.x1} * ${value})` : value

export function Skeleton(props: SkeletonProps) {
  const rest = omit(props, 'width', 'height', 'borderRadius', 'class', 'style')

  return (
    <KSkeleton
      {...rest}
      class={[skeleton({ borderRadius: props.borderRadius }), props.class]}
      style={{
        width: size(props.width),
        height: size(props.height),
        ...(typeof props.style === 'object' ? props.style : {})
      }}
    />
  )
}
