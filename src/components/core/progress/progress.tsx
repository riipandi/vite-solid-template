import { Progress as KProgress } from '@kobalte/core/progress'
import { omit } from 'solid-js'
import type { ComponentProps } from 'solid-js'
import { fill, progress, track } from './progress.css.ts'
import type { ProgressVariants } from './progress.css.ts'

export type ProgressSize = NonNullable<ProgressVariants['size']>
export type ProgressColor = NonNullable<ProgressVariants['color']>

/**
 * A bar that shows how far an operation has come, on Kobalte's Progress
 * (`https://kobalte.dev/docs/core/components/progress`) with the look of
 * Reshaped's ProgressBar (`https://www.reshaped.so/docs/components/progress-bar`).
 * Kobalte names the range `minValue` and `maxValue`. The bar has no visible
 * label, so give it an `aria-label`.
 */
export type ProgressProps = Omit<ComponentProps<typeof KProgress>, 'color' | 'children'> & {
  /** @default 'medium' */
  size?: ProgressSize
  /** `media` sits on images and video. @default 'primary' */
  color?: ProgressColor
}

export function Progress(props: ProgressProps) {
  const rest = omit(props, 'size', 'color', 'class')

  return (
    <KProgress {...rest} class={[progress({ size: props.size, color: props.color }), props.class]}>
      <KProgress.Track class={track}>
        <KProgress.Fill class={fill} />
      </KProgress.Track>
    </KProgress>
  )
}
