/**
 * Shared types: the shapes the token files must follow, and the prop
 * vocabulary components share. A component derives its own `color` and `size`
 * types from these (with `Extract` or `Exclude` for a subset), so a role or a
 * size is spelled once.
 */

/* Prop vocabulary --------------------------------------------------------- */

/** The semantic colour roles: a component's `color` is all of these or a subset. */
export type ColorRole = 'neutral' | 'primary' | 'critical' | 'warning' | 'positive'

/** The control size scale: a Button and a text control of one size are one height. */
export type ControlSize = 'small' | 'medium' | 'large' | 'xlarge'

/** Viewports above the default `small` one. */
export type Viewport = 'medium' | 'large' | 'xlarge'

/** A single value or one per viewport: `{ small: 2, large: 4 }`. */
export type Responsive<T> = T | Partial<Record<'small' | Viewport, T>>

/* Colour ------------------------------------------------------------------ */

export type ColorMode = 'light' | 'dark'

/** A hex colour, e.g. `#3A4FD1`. */
export type Hex = `#${string}`

/** Colour roles; both modes must define every one of them. */
export type ColorTokens = {
  background: Record<
    | ColorRole
    | `${ColorRole}Faded`
    | `${ColorRole}Highlighted`
    | `${ColorRole}HighlightedFaded`
    | 'disabled'
    | 'disabledFaded'
    | 'page'
    | 'pageFaded'
    | 'elevationBase'
    | 'elevationRaised'
    | 'elevationOverlay',
    Hex
  >
  border: Record<ColorRole | `${ColorRole}Faded` | 'disabled', Hex>
  foreground: Record<ColorRole | 'neutralFaded' | 'disabled', Hex>
  onBackground: Record<ColorRole | 'brand', Hex>
  /** Brand identity colour. */
  brand: Hex
  white: Hex
  black: Hex
}

export type ShadowName =
  | 'outline'
  | 'outlineIntense'
  | 'raised'
  | 'raisedIntense'
  | 'overlay'
  | 'overlayIntense'

/** A `box-shadow` value per shadow; both modes must define every one. */
export type ShadowTokens = Record<ShadowName, string>

/* Typography -------------------------------------------------------------- */

export type TitleLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
export type TextSize = 'xxsmall' | 'xsmall' | 'small' | 'medium' | 'large'

/** A text style by its token path: `title.h1`, `label.small`, `paragraph.medium`. */
export type TextVariant = `title.${TitleLevel}` | `label.${TextSize}` | `paragraph.${TextSize}`

/** A text style as a CSS rule, ready for `style()` or `globalStyle()`. */
export type TextStyle = {
  fontFamily: string
  fontWeight: string
  fontSize: string
  lineHeight: string
  letterSpacing: string
}
