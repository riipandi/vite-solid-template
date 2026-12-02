# Styling

updated: 2026-12-02T13:59:41+07:00

Contracts and traps for Vanilla Extract, the design system, and Kobalte. Human reference: the Design System page, `.storybook/stories/design-system.mdx`. Decisions: `architecture.md`.

## Tokens

- Components use tokens, never raw values. Import from the file that owns the group: `colors` and `shadow` from `#/styles/colors.css.ts`; `unit`, `radius`, `stroke`, `fontFamily`, `fontWeight`, `duration`, `easing`, `zIndex`, `media`, `viewport`, and the text styles (`title`, `label`, `paragraph`, `typography`) from `#/styles/tokens.css.ts`; `focusRing`, `glyphSize`, `control`, `field`, `surface`, `menuItem`, and `sprinkles` from `#/styles/utils.css.ts`.
- A CSS variable is named after its token path in kebab case: `colors.background.primaryFaded` is `--color-background-primary-faded`, `unit.x0_5` is `--unit-x0_5`.
- Colour and shadow tokens hold a light and a dark value, typed by `ColorTokens` and `ShadowTokens` in `types.ts`; a token missing in one mode fails typecheck. Light is the default on `:root`; `[data-theme="dark"]` overrides it, and without `data-theme` the OS preference decides.
- Colours are named by role (`neutral`, `primary`, `critical`, `warning`, `positive`), with Reshaped's variants. Hex values live only in `colors.css.ts`; there is no palette layer.
- Size scales are `xxsmall` to `xxlarge`, ascending; units are `x0_5` to `x10`.
- Text styles: `title.h1` to `h6` (headings), `label.*` (UI text), `paragraph.*` (running text). Values follow Reshaped's font tokens; letter spacing is `normal`. Raw `h1` to `h6` get no global style: give a heading a class or use `Text`.

## Shared recipes

`src/styles/utils.css.ts` holds what more than one component wears; a component applies the recipe to the element that draws its box instead of copying values.

- **`control`**: the box of a form control (`size` small to xlarge, `variant` outline, faded, or headless). Its height, padding, and radius equal Button's per size, and `utils.test.tsx` fails if they drift. Invalid and disabled come from `[data-invalid]` and `[data-disabled]` on the element or on the Kobalte root around it.
- **`field`**: the label, description, and error message of Kobalte's form-control parts, as `field.label.medium`, `field.label.large`, and so on; `field.root.<size>` carries the gap and goes on the Kobalte `Root`. A `data-required` label gets a critical `*`, hidden from assistive technology. A disabled field's description stays `neutralFaded`: help text carries meaning when the control is off, and the disabled token fails the 4.5:1 gate.
- **`surface`**: the background, border, shadow, and radius of a raised or overlay panel (`elevation` base, raised, overlay; `rounded`; `inverted`). A floating panel (popover, tooltip, dialog, drawer, menu, select list) keeps the `overlay` default, `background.elevationOverlay` with `shadow.overlay`; only a card chooses `base` or `raised`. `inverted` draws the panel in the other colour mode by re-assigning the colour variables from `colorValues`, because dark tokens exist only on `:root`; the shadow keeps the page mode's value.
- **`menuItem`**: a row of a menu or listbox (`size` small to large, `color` neutral, critical, or primary). It reads `[data-highlighted]`, `[data-selected]` (a chosen option: filled), `[data-checked]` (a checked checkbox or radio row: its indicator shows it and the row keeps no fill, so several checked rows do not all look highlighted), and `[data-disabled]`. A highlighted critical row sits on `background.criticalFaded`, so the row reads as destructive; both pairs pass 4.5:1 (5.8:1 on `criticalFaded`, 5.7:1 on the neutral highlight in light mode).
- Checkbox, radio, and switch share the grid and the box in `checkbox/checkbox.css.ts` (`choiceLayout`, `choiceRoot`, `choiceControl`); a component that needs them imports that stylesheet, as the radio and the switch do. Their input comes before the control in the markup, so the ring is `input:focus-visible + control`.
- Keyboard focus is `:focus-visible` (or `:has(:focus-visible)` on a wrapper). Kobalte sets no `data-focus-visible`, and `componentStateStyles` has no such key.

## Icons

Glyphs are Keyline Icons compiled by `unplugin-icons`: `import IconCheck from '~icons/keyline-icons/check'` is a Solid component that renders one `<svg>` (24px grid, stroke 2, `currentColor`) and spreads its props onto it. A component imports the icons it needs; there is no glyph barrel, so a build bundles only those. `Icon` (`src/components/extra/icon/`) wraps a glyph passed as `svg` and sizes it (`size`: a control size, a number of `unit.x1`, or a CSS length; the default is the text height), colours it (`color`: a foreground token), and hides it from assistive technology unless it has a `label`. `src/icons.d.ts` types the `~icons/*` modules.

## Vanilla Extract

- Every `style()`, `recipe()`, `createVar()`, and `globalStyle()` call lives in a `.css.ts` file. A `.css.ts` file exports only serialisable values (no functions); a helper goes in a plain `.ts` file or stays local.
- Cascade layers wrap global CSS only (`reset → theme → base`, declared in `tokens.css.ts`, which every stylesheet imports first). Component, element, and page styles are unlayered, so they win over resets and base styles, and a `class` passed to a component overrides its defaults by source order.
- A selector in `style()` must target `&`; a child selector goes in `globalStyle` with the parent class interpolated, as `button.css.ts` does for its icon's `svg`.
- Debug class names come from the plugin only for calls imported from `@vanilla-extract/css` or `/recipes`; a wrapper function loses them.
- Sprinkles are for layout elements (`View`, `Text`); do not put them on the root of another component.

## Kobalte

- Build a component on its Kobalte primitive; Reshaped supplies only the look (`roadmap/roadmap-00001-reshaped-parity.md`).
- Check the primitive exists before building one by hand: Kobalte 2.0 ships primitives for display parts too (Card, Badge, Alert, Divider, Image, Link, Skeleton, Progress, Meter, …). The list is https://kobalte.dev/llms.txt; each component's docs are `https://kobalte.dev/docs/core/components/<name>.md` (anatomy, props, data attributes, examples). Read the page, then confirm against `node_modules/@kobalte/core/dist/<name>`, which wins on a conflict.
- Style state from Kobalte's data attributes with `componentStateStyles` from `@kobalte/vanilla-extract` (`[data-disabled]`, `[data-expanded]`, …), not from a prop passed to a recipe. A prop that is a visual choice (`variant`, `size`, `color`) is a recipe variant.
- A component that renders an element is polymorphic like Kobalte's parts: `PolymorphicProps<T, Options>` and `<Polymorphic as={…}>` from `@kobalte/core/polymorphic`, so `as` types the element's own props.
- Props follow Reshaped where it defines them (`color`, `variant`, `size`, `icon`, `loading`, …) and Solid and Kobalte for the rest: `class` (not `className`), `style`, `children`, event handlers, `disabled`, and native attributes as props (no `attributes` prop).
- A part that mounts through a portal (popover, tooltip, dialog, drawer, toast, menus, select and combobox lists) renders its own `Portal`, so it lives outside a test's render container: a unit test finds it with `page` from `vitest/browser` (`page.getByRole('dialog')`), and a story with `screen` from `storybook/test`. A modal part hides the page behind it from assistive technology, so query the page's own elements with `hidden: true` while it is open.
- Kobalte unmounts popover, dialog, tooltip, toast, menu, select, combobox, and collapsible content a frame after the close (`createPresence` with no exit duration, kobaltedev/kobalte#813), so a close keyframe never runs: animate the opening on `[data-expanded]` (`[data-opened]` for a toast) and set `animation: none` under `prefers-reduced-motion` on that same selector. The Drawer is the exception and transitions `transform` and `opacity` through its own closing state. Floating layers use `zIndex.fixed` so a popover or tooltip opened from a dialog sits above its backdrop; a toast region is one above.
- A menu's panel, rows, group label, and separator live in `dropdown-menu/dropdown-menu.css.ts`, which the context menu imports; the select's list panel, scroll box, group label, and check (`select/select.css.ts`) serve the combobox too. Kobalte's description and error message are one component across its form controls, so `FieldContext`, `FieldDescription`, and `FieldErrorMessage` in `text-field/text-field.tsx` serve every field-like root (text field, number field, select, combobox); a new one provides `FieldContext` and takes `field.label` and `fieldSize` for its label.
- Kobalte's `sameWidth` sets the trigger's width on the positioner, which pushes a full-width trigger's list past the viewport on a phone: a list passes `sameWidth={false}` and sets `width: min(var(--kb-popper-anchor-width), var(--kb-popper-content-available-width))`. Kobalte's modal menu focuses its content on open, so a menu's root content skips that focus (`onOpenAutoFocus`), and its trigger leaves the tab order while the menu is open.
