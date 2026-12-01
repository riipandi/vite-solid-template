# Styling

updated: 2026-12-02T05:33:21+07:00

Contracts and traps for Vanilla Extract, the design system, and Kobalte. Human reference: the Design System page, `.storybook/stories/design-system.mdx`. Decisions: `architecture.md`.

## Tokens

- Components use tokens, never raw values. Import from the file that owns the group: `colors` and `shadow` from `#/styles/colors.css.ts`; `unit`, `radius`, `stroke`, `fontFamily`, `fontWeight`, `duration`, `easing`, `zIndex`, `media`, `viewport`, and the text styles (`title`, `label`, `paragraph`, `typography`) from `#/styles/tokens.css.ts`; `focusRing`, `glyphSize`, and `sprinkles` from `#/styles/utils.css.ts`.
- A CSS variable is named after its token path in kebab case: `colors.background.primaryFaded` is `--color-background-primary-faded`, `unit.x0_5` is `--unit-x0_5`.
- Colour and shadow tokens hold a light and a dark value, typed by `ColorTokens` and `ShadowTokens` in `types.ts`; a token missing in one mode fails typecheck. Light is the default on `:root`; `[data-theme="dark"]` overrides it, and without `data-theme` the OS preference decides.
- Colours are named by role (`neutral`, `primary`, `critical`, `warning`, `positive`), with Reshaped's variants. Hex values live only in `colors.css.ts`; there is no palette layer.
- Size scales are `xxsmall` to `xxlarge`, ascending; units are `x0_5` to `x10`.
- Text styles: `title.h1` to `h6` (headings), `label.*` (UI text), `paragraph.*` (running text). Values follow Reshaped's font tokens; letter spacing is `normal`. Raw `h1` to `h6` get no global style: give a heading a class or use `Text`.

## Vanilla Extract

- Every `style()`, `recipe()`, `createVar()`, and `globalStyle()` call lives in a `.css.ts` file. A `.css.ts` file exports only serialisable values (no functions); a helper goes in a plain `.ts` file or stays local.
- Cascade layers wrap global CSS only (`reset → theme → base`, declared in `tokens.css.ts`, which every stylesheet imports first). Component, element, and page styles are unlayered, so they win over resets and base styles, and a `class` passed to a component overrides its defaults by source order.
- A selector in `style()` must target `&`; a child selector goes in `globalStyle` with the parent class interpolated, as `button.css.ts` does for its icon's `svg`.
- Debug class names come from the plugin only for calls imported from `@vanilla-extract/css` or `/recipes`; a wrapper function loses them.
- Sprinkles are for layout elements (`View`, `Text`); do not put them on the root of another component.

## Kobalte

- Build a component on its Kobalte primitive; Reshaped supplies only the look (`roadmap/roadmap-00001-reshaped-parity.md`).
- Style state from Kobalte's data attributes with `componentStateStyles` from `@kobalte/vanilla-extract` (`[data-disabled]`, `[data-expanded]`, …), not from a prop passed to a recipe. A prop that is a visual choice (`variant`, `size`, `color`) is a recipe variant.
- A component that renders an element is polymorphic like Kobalte's parts: `PolymorphicProps<T, Options>` and `<Polymorphic as={…}>` from `@kobalte/core/polymorphic`, so `as` types the element's own props.
- Props follow Reshaped where it defines them (`color`, `variant`, `size`, `icon`, `loading`, …) and Solid and Kobalte for the rest: `class` (not `className`), `style`, `children`, event handlers, `disabled`, and native attributes as props (no `attributes` prop).
