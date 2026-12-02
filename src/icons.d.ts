/**
 * Keyline icons, compiled to Solid components by `unplugin-icons`. The package's
 * own declaration types a component as `ComponentProps<'svg'>`, which Solid 2.0
 * does not accept, so the props are the `<svg>` attributes from `@solidjs/web`.
 */
declare module '~icons/*' {
  import type { JSX } from '@solidjs/web'

  const icon: (props: JSX.SvgSVGAttributes<SVGSVGElement>) => JSX.Element
  export default icon
}
