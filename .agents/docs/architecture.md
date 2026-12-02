# Architecture

updated: 2026-12-02T15:00:00+07:00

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

### The design system follows Reshaped's structure and colour values

Context: the components need a consistent token set and component API to aim at.

Decision: Reshaped's structure (colour roles with faded and highlighted variants, 4px units, radius, shadows, motion, viewports, z-index) and its component props, with Reshaped's colour values (amended 2026-12-02, below), the Allo font (Geom stays as a comment in `src/styles/global/fonts.css.ts`), and the title, label, and paragraph text style names. Reshaped is credited on the Design System page (`.storybook/stories/design-system.mdx`).

Consequences:

- (positive) A proven token structure and component API to reach parity with (`roadmap/roadmap-00001-reshaped-parity.md`).
- (negative) The text style names differ from Reshaped's (`title.h1` for featured-1), so a port maps the names.

Alternatives considered:

- A palette layer (Foundations to Tokens): rejected, colour tokens hold hex values directly; a palette added indirection without a second consumer.
- OKLCH values: rejected, Figma stores sRGB hex, so hex keeps the sync exact.

Amendment (2026-12-02, owner request): colour values follow Reshaped 4.3.0's default theme, Slate (`dist/themes/slate/theme.css`), converted from OKLCH to sRGB hex in `src/styles/colors.css.ts`. Out-of-gamut values are mapped by reducing chroma at fixed lightness and hue (CSS Color 4 gamut mapping); Reshaped's translucent values keep their alpha as eight-digit hex (`#00000008`). `onBackground.brand` maps to Reshaped's `on-brand`, and `brand` becomes Slate's blue, equal to `background.primary`. Shadows and every non-colour token are unchanged. Rejected: keeping the warm custom palette, which diverges from the parity target; OKLCH in code, rejected above. Cost: a visible re-colour of every screen; a component contrast check made against the old palette is redone.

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

### Storybook 11 runs the stories on the Solid 2.0 framework, with a Vite config of its own

Context: the parity work needs one place to see every component in light and dark mode, and a gate that renders each one in Chromium. Two forces shaped the setup: Storybook 10's stable Solid framework adds `vite-plugin-solid` beside `@solidjs/vite-plugin` (two Solid compilers), and the app's `vite.config.ts` plugins (`solid({ start: true })`, `fileRoutes`) take over the HTML entry.

Decision: Storybook 11.0.0 with `storybook-solidjs-vite@11.0.0-next-20261201212654`, pinned exact: it renders Solid 2.0 through `@solidjs/web` and injects no Solid plugin. `.storybook/vite.config.ts` carries only `vanillaExtractPlugin`, `solid({ ssr: false })`, and `tsconfigPaths`, named by `framework.options.builder.viteConfigPath` and extended by the Vitest `storybook` project. Stories are CSF 4. The Vitest config has two projects, `unit` and `storybook`.

Consequences:

- (positive) One Solid compiler; `storybook build` emits `iframe.html`; `pnpm test --project unit` and `--project storybook` run apart.
- (negative) A prerelease framework build, an unmet `typescript <7` peer from `@volar/typescript`, and `minimumReleaseAgeExclude` entries for the Storybook packages. `vite.config.ts` changed shape.

Alternatives considered:

- Storybook 10 with stable `storybook-solidjs-vite@10.7.4`: rejected, its preset needs the two Solid compilers above.
- `@storybook/html` with a hand-written Solid mount: rejected, a framework the template would own.
- `viteFinal` stripping plugins from the inherited app config: rejected, it depends on plugin names that change between releases.

### The Storybook theme toolbar writes `<html>` and never the cookie

Context: the app's `ThemeProvider` writes the `theme-preference` cookie and has no forced-mode prop, so wrapping stories in it would let browsing Storybook change the saved mode.

Decision: a decorator (`.storybook/decorator.tsx`) holds the toolbar mode and the OS preference in Solid signals and sets `data-theme` and `data-theme-mode` on `<html>` directly. The docs container and Storybook's own chrome read the same global. The `ThemeToggle` story supplies a local `ThemeContext`.

Consequences:

- (positive) The saved mode is untouched; `system` follows the OS in both the canvas and the chrome.
- (negative) The decorator repeats the small part of `ThemeProvider` that applies the attributes.

Alternatives considered:

- `ThemeProvider` around every story: rejected, it writes the cookie.
- A `docs-container.tsx` written in JSX: rejected, a docs container is a React component and the project has no React dependency; `docs-container.ts` calls `DocsContainer` as a function.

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

### Glyphs are Keyline Icons compiled by `unplugin-icons`, wrapped by `Icon`

Context: components need a small, consistent set of glyphs (chevrons, check, minus, plus, close, dots), and the project has no icon source. Keyline Icons ship no Solid package; their documented Solid route is `unplugin-icons`.

Decision: `unplugin-icons` with `unpluginIcons({ compiler: 'solid', scale: 1 })` in `vite.config.ts` (which the `unit` Vitest project extends) and `.storybook/vite.config.ts` (which the `storybook` project extends), and `@iconify-json/keyline-icons` as the data. A `~icons/keyline-icons/<name>` import becomes a component that spreads its props onto one `<svg>`; the Solid plugin compiles the module because its default filter takes any `.tsx` id. `Icon` in `src/components/extra/icon/` sizes, colours, and labels a glyph passed as `svg`. Each component imports the icons it needs, so a build bundles only those (the app bundle holds none until a component imports one). `src/icons.d.ts` types the modules, since the package's `types/solid` declaration uses `ComponentProps<'svg'>`, which Solid 2.0 rejects.

Consequences:

- (positive) One consistent stroke style from a maintained set; tree-shaken per import; the same 24px grid as Reshaped's icons.
- (negative) Two development dependencies and a build plugin; a virtual module the type checker needs a declaration for; a Keyline name is part of a component's source (`chevrons-up-down` for the vertical chevron, `x` for close, `more-horizontal` for dots).

Alternatives considered:

- Hand-written inline SVG components (the first design): rejected by the owner, they copied icon shapes by hand and grew with every component.
- A runtime Iconify component or another icon family: rejected, a runtime dependency or a second visual style.
- Hand-copying Keyline's SVG into the tree: rejected by the owner.

### Shared recipes in `utils.css.ts`: control, field, surface, menu item, and an inverted surface by re-assigned colours

Context: Reshaped's text field, select, and combobox share one box; its form controls share one label, description, and error message; its popover, card, dialog, and tooltip share one panel; its menus and pickers share one row. Building each inside its first consumer would move the code when the second one arrives. A tooltip also needs a panel in the other colour mode, but dark tokens are assigned only to `:root[data-theme="dark"]` and to `:root:not([data-theme])` under the OS preference, so a subtree cannot flip by attribute.

Decision: four recipes in `src/styles/utils.css.ts` before any component that wears them (`styling.md`, "Shared recipes"). The inverted `surface` variant re-assigns the colour contract with `assignVars(colors, colorValues[opposite])` and three selectors (dark values by default; light values under `:root[data-theme="dark"]` and under `:root:not([data-theme])` with `prefers-color-scheme: dark`). The shadow keeps the page mode's value. Keyboard focus is `:focus-visible`, not a data attribute: Kobalte sets no `data-focus-visible` and `componentStateStyles` has no such key. A highlighted critical menu row uses `background.criticalFaded`, so the row reads as destructive (the critical foreground was 3.6:1 on the neutral highlight in the first palette; the Slate palette lifted it to 5.7:1 in light mode, and the tint stays by the owner's choice).

Consequences:

- (positive) The picker-to-menu dependency becomes a style dependency; a control and a Button of one size are one height, and a test fails if they drift; the tooltip and the slider's value label share one inversion.
- (negative) The control size table repeats Button's, guarded by that test rather than shared; an inverted surface's shadow does not flip.

Alternatives considered:

- A second theme scope in `colors.css.ts`: rejected, it changes the token layer for one variant.
- A `Theme` subtree component as in Reshaped: rejected, no subtree theme exists here.
- Building each recipe inside its first consumer: rejected, the code moves when the second consumer arrives.

### Wave-1 components follow their Kobalte primitive, and a Reshaped extra sits beside it

Context: Kobalte 2.0 has primitives for Divider, Skeleton, Badge, Link, Image, Card, Alert, Progress, and Resizable; Reshaped's Avatar and Image map onto Kobalte's one Image primitive.

Decision: each component wraps its primitive and keeps Kobalte's anatomy (`Card.Title`, `Resizable.Handle`). `Image` is a plain `<img>` with a fallback and `Avatar` is built on Kobalte's Image, both in `image/`. Visual props are Reshaped's (`raised`, `variant`, `color`, `size`); range and state props are Kobalte's (`minValue`, `maxValue`, `disabled`). A glyph prop takes a glyph component that `Icon` sizes.

Consequences:

- (positive) Kobalte's roles and ARIA wiring come for free (Alert and Badge roles, Card's labelling, the Resizable separator).
- (negative) Kobalte's Resizable prints a reactivity diagnostic from library code (`issues/issue-00001-kobalte-resizable-strict-read.md`); a clickable Card is a link or a button, so it cannot hold other controls.

Alternatives considered:

- Hand-built Card on an Actionable look: rejected, Kobalte has a Card primitive.
- Kobalte's Image for the plain `Image`: rejected, it renders no `<img>` until the picture has loaded, so it cannot keep a box or a server-rendered picture.

### Text inputs keep Kobalte's anatomy and share size and variant through a context

Context: Reshaped's TextField is one box with an optional label from a separate FormControl; Kobalte's TextField, OTPField, and FileField are anatomies of root, label, input, description, and error message, and the OTP field and file field have defects in their form wiring.

Decision: the root takes `size` (and `variant`) and shares them with its parts, so the label, description, error message, and box agree; the part that holds the input draws the shared `control` box and takes the glyphs, slots, and affixes. Where Kobalte's wiring is wrong the wrapper fixes it locally (`plan-00002`, D20 and D21) and the defect is filed (`issues/issue-00002-kobalte-form-parts.md`).

Consequences:

- (positive) A field, an OTP cell, and a Button of one size are one height, checked in each component's test; label and error styles come from one `field` recipe.
- (negative) The OTP and file field carry small workarounds that go when Kobalte fixes the ids; `TextField.Input` has two layers (the box and the `<input>`), so `class` styles the box.

Alternatives considered:

- A one-piece TextField with a `label` prop: rejected, it hides Kobalte's parts and their ARIA wiring.
- A separate `TextArea` root: rejected, Kobalte's root already serves both inputs.

### Composites reuse a sibling's look and Kobalte's behaviour: number field on the text field, toggle group on the toggle button, one-piece calendar

Context: Reshaped's NumberField is a TextField with stepper controls, its ToggleButtonGroup is a Button group around ToggleButtons, and its Calendar is one component with a month and year picker view. Kobalte's number field, toggle group, and calendar are anatomies that import neither the text field nor the toggle button, and Kobalte 2.0 has defects in each (`issues/issue-00004-kobalte-number-calendar-toggle-group.md`).

Decision: the number field imports the text field's stylesheet (the shared `control` box, input, and affixes) and adds the stepper column; the toggle group renders Kobalte's `ToggleGroup.Item` as Button (`as={Button}`), as the toggle button does, and joins the items with CSS; the calendar draws the header and the months by default and exports its parts for another layout. State keeps Kobalte's names and shapes (`multiple`, `selectionMode`, native `Date` values, the formatted `value` of the number field), visual props are Reshaped's. A defect is worked around in the wrapper (the calendar header is a `div`, the number field leaves out `rawValue`) and filed (`plan-00002`, D37 to D40).

Consequences:

- (positive) A number field and a Button of one size are one height, and the steppers swap to minus and plus on a touch screen; a toggle group is one tab stop with Kobalte's arrow keys; the calendar follows the locale's first weekday and direction with no weekday prop.
- (negative) The calendar has no month and year picker view, since Kobalte has none; the number field cannot be controlled by a number, only by its formatted string; a tab list that scrolls has no visible scrollbar (D36).

Alternatives considered:

- A number field built on the text field component: rejected, Kobalte's number field has its own input, label, and form wiring.
- A hand-built month and year picker for the calendar: rejected, a feature Kobalte lacks, outside the plan's scope.
- A `firstWeekDay` prop on the calendar: rejected, it would override the locale with a number Kobalte does not read (D11).

### Overlays render their own portal, open with an animation, and close at once, except the drawer

Context: Reshaped's Popover, Tooltip, Modal, and Toast open with a short scale or slide and close with the reverse. Kobalte 2.0 mounts the content of its popover, dialog, tooltip, and toast through `createPresence` with no exit duration, so the content is gone a frame after the close and a close keyframe never runs (`issues/issue-00003-kobalte-choice-controls.md`, kobaltedev/kobalte#813). Kobalte's non-modal popover has no focus management, its toast region hotkey is never attached, and its toast renders `li role="status"`, which axe rejects (`issues/issue-00005-kobalte-overlays.md`). Its Drawer is a separate primitive that keeps its panel mounted through a closing state.

Decision: each content part wraps Kobalte's Portal (and the dialog's backdrop and scrolling positioner), so a caller writes the trigger and the content. Open animations use `duration` and `easing` tokens and stop under reduced motion; no exit animation is faked, and the Drawer, whose close transition Kobalte runs, slides out. A Popover is modal by default so that focus moves in, stays, and returns; the toast and its list render as `div`, and the region re-hands Kobalte its hotkey after mounting. A popover or tooltip floats on the overlay surface (`background.elevationOverlay`, `shadow.overlay`; the tooltip inverted), a dialog and a drawer on the same surface over a 70% black backdrop, and a toast on a solid role fill or the overlay surface. Layers: popover, tooltip, dialog, and drawer on `zIndex.fixed` (DOM order decides between them), the toast region one above. D41 to D49 of `archive/plan-00002-reshaped-parity-components.md` carry the details.

Consequences:

- (positive) A dialog, drawer, popover, tooltip, and toast take focus, scroll lock, `Escape`, the outside press, and the focus return from Kobalte, and each is asserted in a unit test and a story; opening is animated and a phone with reduced motion sees none.
- (negative) A dialog, popover, tooltip, and toast vanish at once until Kobalte fixes the presence call; an open popover is modal, so the page behind it is inert; the toast's list semantics are plain `div`s; a few workarounds go when Kobalte fixes the defects.

Alternatives considered:

- A faked exit animation (a clone, or a delayed unmount): rejected, it fights Kobalte's unmount and breaks focus return.
- `forceMount` with an own close animation: rejected, Kobalte measures once when `present` flips (D31).
- Kobalte's separate Portal and Overlay parts on the wrapper: rejected, a missing portal puts a modal in the page flow.
- A non-modal popover with a focus effect of our own: rejected, a hack on a part Kobalte wires.
- Reshaped's floating side panel for the drawer: rejected, Kobalte's inline `translate3d(100%)` would leave a sliver of the closing panel on screen.

### Menus and pickers keep Kobalte's models and share rows, the list panel, and the field parts; two workarounds make the menus keyboard-complete

Context: Reshaped's DropdownMenu is a popover of menu items, its Select a trigger over the same items, and its Autocomplete a text field over them. Kobalte's dropdown menu and context menu export one set of item parts, and its select and combobox one list item; each has defects that show only under a real keyboard or axe (`issues/issue-00006-kobalte-menus-and-pickers.md`): a keyboard open leaves the first row highlighted but unfocused, a modal menu leaves its trigger tabbable under `aria-hidden`, and the combobox announces a count for one option only.

Decision: `ContextMenu` re-exports the dropdown menu's wrapped parts and its stylesheet; `Select` and `Combobox` keep Kobalte's options model (`options`, `optionValue`, `optionTextValue`, `itemComponent`, groups) and share one `Select.Item`, one list panel, and the text field's `FieldContext`, `FieldDescription`, `FieldErrorMessage`, sizes, and box, so no field part is declared twice. The menu content skips Kobalte's own focus so the list focuses the first row; the dropdown trigger leaves the tab order while its menu is open; the combobox root passes complete English `translations`; the lists are `sameWidth={false}` with a width of the trigger's, capped at the room the viewport leaves. Escape closes every open menu and ArrowLeft one sub-menu, which is Kobalte's documented behaviour and corrects D12. A checked checkbox or radio row keeps no fill (the shared `menuItem` recipe fills only `[data-selected]` and a highlighted row), so several checked rows do not all look highlighted (D56). The decisions are D50 to D56 in `archive/plan-00002-reshaped-parity-components.md`.

Consequences:

- (positive) Four components for the price of two stylesheets; a select, a combobox, a text field, and a number field of one size are one height; every menu path (open, arrows, Home, End, typeahead, Enter, Space, Escape, sub-menu) is asserted in a unit test and a story, and the phone-width overflow gate passes with a full-width select.
- (negative) A context menu's `position` is fixed by the pointer; the combobox has no chip UI for `multiple`; a few workarounds (`skipContentFocus`, the open-state context, the translations constant) go when Kobalte fixes the defects; the menus' `position` remounts in the Playground.

Alternatives considered:

- A non-modal menu: rejected, Kobalte returns focus to the trigger inside the modal focus trap only, so Escape and Enter would leave focus on `body`.
- Turning axe's `aria-hidden-focus` off for the menu stories: rejected, it hides a real finding.
- A separate stylesheet and parts for the context menu: rejected, Kobalte's two menus share their parts.
- Forking the field parts per picker: rejected, they would drift.
- A Reshaped-style one-piece Select with `renderTrigger`: rejected, it hides Kobalte's `Select.Value` render prop and its ARIA wiring.

### A component is `unstable` in Storybook when its wrapper works around an open Kobalte defect that changes behaviour or accessibility

Context: the wrappers sit on Kobalte 2.0, whose open defects (`issues/issue-00001` to `issue-00006`) differ in weight: some only print a reactivity diagnostic, others break a key, a focus path, or an accessible name, and the wrapper patches them. A reader of the catalog cannot tell a solid component from one whose API or behaviour will change when Kobalte fixes the defect. Storybook 11's sidebar filter menu lists every tag the stories carry, so a plain tag needs no configuration.

Decision: a component carries `tags: ['unstable']` on its stories' meta (beside `autodocs`) when its wrapper works around an open Kobalte defect that changes behaviour or accessibility, or when it ships with a known missing behaviour. A diagnostics-only defect, and the missing close animation (kobaltedev/kobalte#813), alone do not qualify. The tag shows in the sidebar's tag filter, and `.storybook/stories/components.mdx` marks each such component in its table and explains the mark. The tag leaves with the workaround, when the issue item closes.

The list, with the item each hangs on:

- Slider: `issue-00003`, thumb never editable (`EditableThumb`) and the nested focusable input (`inert`).
- Popover: `issue-00005`, no focus management when non-modal (modal by default).
- Toast: `issue-00005`, the Alt + T hotkey never attached and the `li role="status"` axe finding (`as='div'`).
- DropdownMenu: `issue-00006`, a keyboard open leaves the first row unfocused (`skipContentFocus`) and a modal menu leaves its trigger tabbable (`MenuOpenContext`).
- ContextMenu: `issue-00006`, the same keyboard-open defect (`skipContentFocus`).
- Combobox: `issue-00006`, the count announcement is empty for two or more options (the `translations` constant).
- Calendar: `issue-00004`, the header is a banner landmark (`as='div'`).
- NumberField: `issue-00004`, a controlled `rawValue` is never applied, so it is left out of the props.
- OtpField: `issue-00002`, the input has no accessible name (ids registered by the wrapper).
- FileField: `issue-00002`, the root and the input share an id and the dropzone nests a button (own id, plain group).

Consequences:

- (positive) A reader sees which components may change; the criterion is checkable against an issue item, so the list stays honest.
- (negative) The tag is set by hand and can drift from the issues; the marker in `components.mdx` is a second place to edit; the sidebar shows no badge, only the filter.

Alternatives considered:

- Every component with any Kobalte issue: rejected, diagnostics-only items (Resizable, Tabs, RadioGroup, Tooltip, Select, Collapsible and Accordion) change nothing a consumer sees, so the badge would mean nothing.
- ToggleGroup: rejected, its `undefined`-prop defect shows only when a caller forwards `undefined`, and the wrapper applies its own defaults.
- TextField: rejected, no open item touches it.
- `storybook-addon-tag-badges` for a badge in the sidebar and toolbar: tried on 2026-12-02 and rejected. Versions 4.0.0 to 4.1.0 import `getPrintHole` from `storybook/open-service`, which Storybook 11.0.0 does not export (the manager build fails with `NoMatchingExportError`), and 3.1.0, which avoids it, imports `WithTooltip` from `storybook/internal/components`, also missing, and declares `storybook ^10.3.0`. Reopen when an addon release builds on the Storybook version in `package.json`; then the badge goes in `.storybook/manager.ts` ahead of the addon's defaults, and the owner approves the dependency again.
- A prefix tag such as `status:unstable`: rejected, a plain tag is the shortest to write and filter by.
