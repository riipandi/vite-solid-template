# Architecture

updated: 2026-12-02T05:33:21+07:00

The architecture and the reasoning behind it. The layout lives in `shape.md`; the binding rules derived from these decisions live in `rules.md`, `solid.md`, and `styling.md`. This file keeps the why, so a settled decision is not re-litigated.

## Decision records

One record per decision. Format:

```text
### <The decision, stated as the state of the world>

Context: <the forces: the constraint, the problem. One short paragraph.>

Decision: <what was picked, and the one reason that survived the alternatives.>

Consequences:

- (positive) <the benefit, named concretely>
- (negative) <the cost, the trade-off, or the capability given up>

Alternatives considered:

- <alternative>: rejected, <the reason, specific to this tree>
```

The records below were decided by the owner between 2026-12-01 and 2026-12-02, while the design system was built.

### Styles are written with Vanilla Extract, not StyleX

Context: the template needs typed, zero-runtime styles that work with Solid 2 and Vite 8.

Decision: Vanilla Extract (`@vanilla-extract/css`, recipes, sprinkles), replacing StyleX (commit `9410dbe`).

Consequences:

- (positive) Typed CSS variables, recipes for component variants, and sprinkles for layout, all extracted at build time.
- (negative) Style code must live in `.css.ts` files, which export only serialisable values.

### The design system follows Reshaped's structure, with this project's own values

Context: the components need a consistent token set and component API to aim at.

Decision: Reshaped's structure (colour roles with faded and highlighted variants, 4px units, radius, shadows, motion, viewports, z-index) and its component props, with the project's own hex values, the Geom font, and the title, label, and paragraph text style names. Reshaped is credited in `docs/design-system.md`.

Consequences:

- (positive) A proven token structure and component API to reach parity with (`roadmap/roadmap-00001-reshaped-parity.md`).
- (negative) The text style names differ from Reshaped's (`title.h1` for featured-1), so a port maps the names.

Alternatives considered:

- A palette layer (Foundations to Tokens): rejected, colour tokens hold hex values directly; a palette added indirection without a second consumer.
- OKLCH values: rejected, Figma stores sRGB hex, so hex keeps the sync exact.

### Tokens are TypeScript values with CSS variable names from their path

Context: tokens must sync with Figma by name and stay type-safe in code.

Decision: tokens are written as TypeScript in `src/styles/tokens.css.ts` and `colors.css.ts`. Each variable is named after its path (`--color-background-primary-faded`), and light and dark colours share one type, so a missing token fails typecheck.

Consequences:

- (positive) Names match Figma and DevTools; no conversion layer.
- (negative) A Figma export needs a script to produce the TypeScript, or a manual edit.

Alternatives considered:

- DTCG JSON files with a resolver: rejected by the owner as uncomfortable to edit.

### Cascade layers wrap global CSS only

Context: utility classes and component styles must not fight, and a `class` passed to a component must win.

Decision: `reset → theme → base` layers for global CSS; component, element, and page styles stay unlayered, as in Reshaped. Layout utilities live in `View` and `Text`, not on other components' roots.

Consequences:

- (positive) No wrapper around `style()`, so debug class names stay; overrides work by source order.
- (negative) A sprinkle class on another component's root can lose to that component's style.

Alternatives considered:

- A `components` layer with an `inComponents()` wrapper: rejected, every style needed the wrapper.
- A `componentStyle()` helper: rejected, it loses Vanilla Extract's debug class names.

### Components are built on Kobalte; Reshaped supplies only the look

Context: accessibility and state handling are expensive to build and test.

Decision: each component in `src/components/core/` wraps its Kobalte primitive. State is styled from Kobalte's data attributes with `componentStateStyles`; visual choices are recipe variants. Components that render an element are polymorphic through `@kobalte/core/polymorphic`.

Consequences:

- (positive) Kobalte's keyboard, focus, and ARIA behaviour; one source of state.
- (negative) A Reshaped component with no Kobalte primitive (Loader, Table, ScrollArea, …) is built from scratch in `src/components/extra/`.

### The colour mode lives in a cookie and on `data-theme`

Context: the first paint must use the right mode, with or without SSR.

Decision: the preference is stored in the `theme-preference` cookie only. `ThemeScript` sets `data-theme` and `data-theme-mode` on `<html>` before first paint; `ThemeProvider` reads `data-theme-mode` on the client and the request cookie on the server.

Consequences:

- (positive) No flash of the wrong mode; the server can read the same value.
- (negative) A browser that blocks cookies keeps the system mode.

Alternatives considered:

- localStorage as well: rejected, it duplicated the cookie and the read logic.
