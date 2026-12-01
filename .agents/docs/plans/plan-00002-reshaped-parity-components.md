---
status: in-progress
created: 2026-12-02T05:42:32+07:00
updated: 2026-12-02T06:57:16+07:00
phases:
  - id: 1
    title: Dependency audit and build order
    status: committed (f274bb6)
    note: 'The audit is `audit/audit-00001-component-dependencies.md`: the order stands, no component moves. Decisions D7 to D12 record the five open points; D2 and D3 are amended (no `[data-focus-visible]`; Keyline Icons replace hand-written glyphs).'
  - id: 2
    title: Shared foundations (Icon, control, field, surface, menu-item)
    status: committed (caf1e70)
    note: "Keyline compiles under `@solidjs/vite-plugin` and Solid 2.0 (the `Icon` tests and stories render the real glyphs), but `unplugin-icons/types/solid` types a glyph as `ComponentProps<'svg'>`, which Solid 2.0 rejects, so `src/icons.d.ts` declares `~icons/*` instead and `tsconfig.json` is unchanged. The recipe stories are one file, `src/styles/recipes.stories.tsx` (group Styles, added to `storySorts`). A highlighted critical `menuItem` uses `background.criticalFaded` (D13). Button keeps its own size table; a test asserts equal heights. `pnpm build` bundles no Keyline icon (the app imports none yet); the static Storybook holds exactly the 10 imported glyphs."
  - id: 3
    title: Wave 1, leaves (divider, skeleton, badge, link, image, card, alert, progress, resizable)
    status: committed (da50628)
    note: 'Card is built on Kobalte Card with its parts (D18). Image is a plain `<img>` and Avatar sits on Kobalte Image (D5). Prop names settled in D17; `Resizable` allows one library diagnostic (D19, `issues/issue-00001-kobalte-resizable-strict-read.md`). Demo pictures come from `src/fixtures/pictures.ts`, since a named export in a stories file is read as a story.'
  - id: 4
    title: Wave 2, text inputs (text-field, otp-field, file-field)
    status: committed (hash in the phase 5 commit)
    note: 'TextField, OtpField, and FileField are Kobalte anatomies with the size and variant set on the root (D20). Three Kobalte defects are worked around and filed in `issues/issue-00002-kobalte-form-parts.md` (D21). D13 re-measured against the Slate palette (D15).'
  - id: 5
    title: Wave 2, choice controls (checkbox, radio-group, switch, slider, toggle-button)
    status: pending
    note: none
  - id: 6
    title: Waves 2 and 3, disclosure and navigation (collapsible, accordion, tabs, breadcrumbs, pagination)
    status: pending
    note: none
  - id: 7
    title: Wave 3, composites (number-field, toggle-group, calendar)
    status: pending
    note: none
  - id: 8
    title: Wave 4, overlays (popover, tooltip, dialog, drawer, toast)
    status: pending
    note: none
  - id: 9
    title: Wave 5, menus and pickers (dropdown-menu, context-menu, select, combobox)
    status: pending
    note: none
  - id: 10
    title: Docs sync, ledger close, handover
    status: pending
    note: none
  - id: 11
    title: Final validation
    status: pending
    note: none
---

## Build the Reshaped-parity components on Kobalte, in dependency order: the 34 placeholders marked `TODO: Reshaped parity, phase 1.`

### Objective

Roadmap entry RI-1 (`roadmap/roadmap-00001-reshaped-parity.md`) asks for every Kobalte component with a Reshaped counterpart to reach that counterpart's look, with behaviour and state props from Kobalte. After this plan, each of the 34 marked placeholders exports a tested, token-only component with its Storybook stories, built in waves so no component waits on one that does not exist yet. It starts only after `plan-00001-storybook-setup.md` is done, and it does not touch Kobalte folders without a Reshaped counterpart or the components without a Kobalte primitive (RI-2).

### Current state (verified in the tree, 2026-12-02)

- **Placeholders**: `grep -rl "TODO: Reshaped parity, phase 1." src/components/core` returns 34 `<name>.tsx` files, each a doc block plus `export default {}` (e.g. `src/components/core/card/card.tsx:1-6`); their `.css.ts` and `index.ts` are `export default {}`.
- **Reference implementation**: Button (`src/components/core/button/`): recipe with `createVar` sizes and colours, per-size `paddingBlock`/`paddingInline`/`gap` from `unit` (`button.css.ts:109-144`), Kobalte `Button`/`Link` with Reshaped props, tests on role, attribute leakage, and icon-only labelling (`button.test.tsx`).
- **Shared styling**: `focusRing` and `glyphSize` in `src/styles/utils.css.ts:14-28`; the header says a recipe moves there when a second component needs it (`utils.css.ts:6-9`). No control, field, surface, or menu-item recipe exists.
- **Kobalte**: `@kobalte/core@2.0.0`, `@kobalte/vanilla-extract@0.5.0` (`pnpm-lock.yaml:587,599`). Gaps against Reshaped: no checkbox group (`node_modules/@kobalte/core/dist/checkbox/index.js:1`); `image` is `Root/Img/Fallback`, an avatar primitive (`image/index.js:1`); `alert` is only `Root` (`alert/index.js:1`); `drawer` re-exports Dialog parts (`drawer/index.js:1`); `accordion` imports `collapsible`; `toggle-group` imports `toggle-button`.
- **No icon source**: `package.json` has no icon package; D3 adds Keyline Icons through `unplugin-icons`.
- **Storybook**: set up by `plan-00001-storybook-setup.md` (`.storybook/`, `pnpm storybook`); Button, View, Text, and ThemeToggle have stories, and the 54 placeholder stories are deleted. A component's story lands with the component.
- **Dependency audit (researcher, 2026-12-02)**: Reshaped's composition read from `reshaped@4.3.0` (MIT) `dist/components/*`, Kobalte's from `node_modules/@kobalte/core/dist/*`. Its graph is the order below; phase 1 re-verified it against the sources and recorded the result in `audit/audit-00001-component-dependencies.md`.

### Dependency graph (verified by `audit-00001`, with its corrections applied)

| Component     | Composes (Reshaped)                                                       | Needs from foundations                   |
| ------------- | ------------------------------------------------------------------------- | ---------------------------------------- |
| divider       | Text label                                                                | none                                     |
| skeleton      | View                                                                      | none                                     |
| badge         | Actionable, Icon (Close), Text                                            | Icon                                     |
| link          | Actionable, Icon                                                          | Icon                                     |
| image         | none (Avatar: Icon, Image, View; built on Kobalte `image`)                | Icon                                     |
| card          | View, Actionable                                                          | surface                                  |
| alert         | Icon, Text, View                                                          | Icon                                     |
| progress      | none                                                                      | none                                     |
| resizable     | View                                                                      | none                                     |
| text-field    | FormControl, Icon                                                         | control, field                           |
| otp-field     | FormControl, Text, View                                                   | control, field                           |
| file-field    | View                                                                      | field                                    |
| checkbox      | FormControl, HiddenInput, Icon (Checkmark)                                | field, Icon                              |
| radio-group   | FormControl, Text                                                         | field                                    |
| switch        | FormControl, Text                                                         | field                                    |
| slider        | FormControl, Text, inverted theme (value label)                           | field, surface (inverted)                |
| toggle-button | Button                                                                    | none                                     |
| collapsible   | Expandable                                                                | none                                     |
| accordion     | collapsible, Actionable, Icon (ChevronDown), View                         | Icon                                     |
| tabs          | Actionable, HiddenInput, Icon (scroll chevrons), Text                     | Icon                                     |
| breadcrumbs   | Button, Link, Icon (ChevronRight, DotsHorizontal)                         | Icon                                     |
| pagination    | Button, Icon (ChevronLeft/Right)                                          | Icon                                     |
| number-field  | text-field styles (not the component), Icon (ChevronUp/Down, Plus, Minus) | control, field, Icon                     |
| toggle-group  | toggle-button                                                             | none                                     |
| calendar      | Button, Icon (ChevronLeft/Right)                                          | Icon                                     |
| popover       | Flyout, Dismissible (Button + Close)                                      | surface, Icon                            |
| tooltip       | Flyout, inverted surface                                                  | surface                                  |
| dialog        | Overlay, Text                                                             | surface, Icon (Close)                    |
| drawer        | dialog                                                                    | surface                                  |
| toast         | Button, Icon, View, Text                                                  | surface, Icon                            |
| dropdown-menu | Popover look (style), MenuItem, Icon (ChevronRight)                       | surface, menu-item, Icon                 |
| context-menu  | dropdown-menu                                                             | surface, menu-item                       |
| select        | DropdownMenu items, FormControl, Icon (Checkmark, ChevronVertical)        | control, field, surface, menu-item, Icon |
| combobox      | DropdownMenu and TextField looks (styles)                                 | control, field, surface, menu-item       |

### Decisions

- **D1 (2026-12-02): build in waves from the dependency graph, after an audit phase.** Wave 1 holds leaves; wave 2 needs only the foundations; wave 3 composes a wave-2 component (number-field on text-field, toggle-group on toggle-button, accordion on collapsible); wave 4 adds overlays; wave 5 the menus and pickers. Phase 1 re-verifies the graph and fixes the order before any code. The cost: one audit phase before the first component. Rejected: grouping by family alone, it put pickers before the surface they need (the previous draft of this plan).
- **D2 (2026-12-02): five shared foundations land before any component**, in `src/styles/utils.css.ts` unless named otherwise: `control` (box height, padding, border, radius per `ControlSize`, from Button's units), `field` (label, description, and error message styles for Kobalte's form-control parts), `surface` (raised and overlay background, border, shadow, radius; an inverted variant for tooltip), `menuItem` (shared by select, combobox, dropdown-menu, context-menu), and the `Icon` wrapper (D3). State comes from `componentStateStyles` (`[data-invalid]`, `[data-disabled]`, `[data-highlighted]`, `[data-selected]`, `[data-checked]`); keyboard focus is `:focus-visible` (`:focus-within` on a wrapper around an input), because Kobalte sets no `data-focus-visible` and `componentStateStyles` has no such key (audit F-02, amended 2026-12-02). The surface and menu-item recipes break the picker-to-menu dependency: it becomes a style dependency, not a component one; the same holds for number-field on text-field and combobox on text-field and dropdown-menu, since Kobalte's number-field, combobox, and select import neither (audit F-05). Rejected: building them inside the first consumer, which moves code later.
- **D3 (2026-12-02, revised the same day by the owner): glyphs are Keyline Icons through `unplugin-icons`, wrapped by an `Icon` component in `src/components/extra/icon/`.** Keyline ships no Solid package; its documented Solid path is `unplugin-icons` with `Icons({ compiler: 'solid', scale: 1 })`, imported as `import IconChevronDown from '~icons/keyline-icons/chevron-down'`. The Vite config of the app (which the `unit` Vitest project extends) and `.storybook/vite.config.ts` (which the `storybook` project extends) carry the plugin. `Icon` takes the glyph as `svg` and sizes and colours it at Reshaped Icon parity (`svg`, `size`, `color`, `autoWidth`; a number `size` is a multiple of `unit.x1`, as in Reshaped's height resolver), and hides it from assistive technology unless it is given a label. Components import the Keyline icons they need directly; no glyph set is re-exported. Names verified in `@iconify-json/keyline-icons@1.2.27` (24×24, stroke 2): `chevron-down`, `chevron-up`, `chevron-left`, `chevron-right`, `chevrons-up-down` (the vertical chevron), `check`, `minus`, `plus`, `x` (close), `more-horizontal` (dots). The cost: two development dependencies, `unplugin-icons` and `@iconify-json/keyline-icons`, approved for this purpose only (`rules.md`, "Approved"); a virtual module the type checker needs a declaration for (`unplugin-icons/types/solid`). This takes Icon out of RI-2. Alert and Toast take a user-supplied `icon`. Rejected: the original D3, hand-written inline SVG components, which copied icon shapes by hand; a runtime icon component (`@iconify/...`) or another icon family, they add a runtime dependency or a second style; hand-copying Keyline's SVG into the tree, which the owner ruled out.
- **D4 (2026-12-02): behaviour and state props from Kobalte, visual props from Reshaped.** State and events keep Kobalte's names (`open`/`onOpenChange`, `value`/`defaultValue`/`onChange`, `checked`, `disabled`, `validationState`); visual props take Reshaped's (`size`, `variant`, `color`, `position`, `padding`, `elevated`, `rounded`). Multi-part components export Kobalte's anatomy as a namespace (`Tabs.List`, `Tabs.Trigger`, `Tabs.Content`), each part polymorphic. Rejected: Reshaped state names over Kobalte, a translation layer that hides Kobalte's docs.
- **D5 (2026-12-02): export names follow the Kobalte folder** (`Dialog`, `Drawer`, `Collapsible`, `Combobox`, `FileField`, `OtpField`, `Progress`); Reshaped extras live beside their primitive: `CheckboxGroup` in `checkbox/` (hand-built over Kobalte `Checkbox`, since Kobalte has no group), `Avatar` in `image/` (on Kobalte `image`, while `Image` is a plain `<img>` wrapper), `TextArea` in `text-field/`.
- **D6 (2026-12-02): every component lands with its stories** (`<name>.stories.tsx`: a `Playground` with controls, one story per visual prop, a `play` for its keyboard path), which replaces a showcase route.
- **D7 (2026-12-02, phase 1): the wave order stands.** `audit-00001` found no back edge: link (phase 3) precedes breadcrumbs (6), toggle-button (5) precedes toggle-group (7), collapsible precedes accordion in phase 6, dialog precedes drawer in phase 8, dropdown-menu precedes context-menu in phase 9. Several rows of the graph were incomplete (audit F-01, F-03) and are corrected above; none moves a component. Rejected: moving number-field earlier, it needs text-field's stylesheet.
- **D8 (2026-12-02, phase 1): the checkbox indeterminate mark is the `minus` glyph in `Checkbox.Indicator`**, styled from `[data-indeterminate]`. Kobalte mounts the Indicator while checked or indeterminate and sets the input's native `indeterminate`; Reshaped's `.dash` span is the same dash. Rejected: a custom dash element, it duplicates the glyph.
- **D9 (2026-12-02, phase 1): the tooltip keeps Kobalte's group mechanism with Reshaped's timings.** Kobalte's tooltip has a module-level skip timer (open delay 700, close delay 300, skip delay 300); Reshaped's cooldown is 600 ms to open and 500 ms to skip. The Tooltip sets `openDelay` 600 and `skipDelayDuration` 500 and keeps Kobalte's `closeDelay`. Phase 8 checks that touch hover does not open it (Reshaped's `disableTouchTrigger`). Rejected: a tooltip-group component, Kobalte already shares the timer.
- **D10 (2026-12-02, phase 1): the inverted surface re-assigns the colour contract.** Dark tokens exist only on `:root[data-theme="dark"]` and under the OS preference when `data-theme` is absent, so a subtree cannot flip by attribute. The `surface` inverted variant assigns `assignVars(colors, colorValues[opposite])` with three selectors (default: dark values; `:root[data-theme="dark"] &` and `:root:not([data-theme]) &` under `prefers-color-scheme: dark`: light values). The shadow keeps the current mode's value, since the per-mode shadow values are not exported. Tooltip and the slider's value label use it. Rejected: a second theme scope in `colors.css.ts`, a token change for one variant; a `Theme` component, no subtree theme exists.
- **D11 (2026-12-02, phase 1): the Calendar's first weekday follows the locale.** Kobalte takes it from `UIProvider`'s locale (or the `locale` prop) through `Intl` week info; there is no `firstWeekDay` prop. Reshaped's `range`, `min`, and `max` become Kobalte's `selectionMode`, `minValue`, and `maxValue` (D4). Rejected: a `firstWeekDay` prop, it would override the locale with a number Kobalte does not read.
- **D12 (2026-12-02, phase 1): the menus use `dismissable-layer`**, so Escape closes the top-most layer first (a sub-menu before its menu), as do popover, tooltip, dialog, select, and combobox. No menu-specific dismissal code is written; phase 9 asserts the order.
- **D13 (2026-12-02, phase 2): a highlighted critical menu row sits on `background.criticalFaded`.** Reshaped puts the critical foreground on the neutral highlight; here that pair was 3.6:1 in light mode in the first palette (see D15 for the Slate palette), below the 4.5:1 the a11y gate demands. `criticalFaded` is 4.9:1 (light) and 8.3:1 (dark). No token is added. Rejected: the neutral highlight with an a11y opt-out, a known defect in every menu.
- **D14 (2026-12-02, phase 2): `Icon` keeps Reshaped's names with the Solid conventions.** `svg` (a glyph component, not a node), `size` (a control size, a number of `unit.x1`, or a CSS length; default the text height), `color` (a foreground token, `neutralFaded` not `neutral-faded`, as `Text` writes it), `autoWidth`, `label` (a role `img` and a name; without it `aria-hidden`), `class`, `style`, and polymorphic `as`. Rejected: a `className`/`attributes` pair, Solid and styling.md use `class` and native props.

- **D15 (2026-12-02, owner): D13 stands.** A highlighted critical menu row stays on `background.criticalFaded`; the owner did not object. Re-measured against the Slate palette (`bf8788c`) in phase 4: critical text is 5.8:1 on `criticalFaded` and 5.7:1 on the neutral highlight in light mode, 7.0:1 and 6.1:1 in dark mode, so the 3.6:1 that motivated D13 no longer holds; the tint is kept as a look choice, not a contrast fix.
- **D16 (2026-12-02, owner): popovers, dropdowns, and other floating surfaces use `background.elevationOverlay` with `shadow.overlay`**, as Reshaped and the `surface` default do. Rejected: `raised`, which would diverge from Reshaped. Phase 8 also updates the Elevation rule in `.storybook/stories/design-system.mdx` to match.
- **D17 (2026-12-02, phase 3): prop names where the plan and the sources differ.** Card takes `raised`, not `elevated`: Reshaped 4.3.0 calls it `raised` (`Card.types.d.ts`) and Button already does. Progress takes Kobalte's `minValue` and `maxValue`, not `min` and `max` (D4: range is state, from Kobalte). Skeleton has no `variant`: Reshaped's Skeleton has `width`, `height`, and `borderRadius` only. Resizable takes `direction` (`row`, `column`) and maps it to Kobalte's `orientation`. Divider takes `inset` in units, as Reshaped does, because Kobalte's `inset` is a string that only sets `data-inset`. `icon`, `endIcon`, and Avatar's `icon` take a glyph component (`IconGlyph`), which `Icon` sizes and hides from assistive technology; Button's `icon` is a JSX element and predates this, so the two differ until Button is aligned (not done here: it is outside the phase). Reshaped features left out: Badge `hidden`, `href`/`onClick`, and `Badge.Container`; Image `outline`, `renderImage`, and responsive sizes. Rejected: copying every Reshaped prop, each adds API nobody asked for.
- **D18 (2026-12-02, phase 3): Card is built on Kobalte's Card** (`Card.Header`, `HeaderAction`, `Title`, `Description`, `Footer`; the padded content layer is Kobalte's `Card.Content`, rendered by the root). The Title and Description wire `aria-labelledby` and `aria-describedby`. With `href` or `onClick` the root is Kobalte's Link or Button through `as`, since Kobalte documents no clickable card. Cost: a clickable card must not hold other interactive content. Rejected: a hand-built `<div>` with an Actionable look, it ignored the primitive.
- **D19 (2026-12-02, phase 3): `Resizable` tolerates Kobalte's own `STRICT_READ_UNTRACKED`.** The library reads merged props in effect callbacks (`issues/issue-00001-kobalte-resizable-strict-read.md`). The test allows that one code and the stories opt out of the console gate with a comment; every other code still fails. Rejected: wrapping the reads in `untrack`, which the rules forbid and which cannot reach library code; dropping Resizable, the Reshaped component has a Kobalte primitive.

- **D20 (2026-12-02, phase 4): the text inputs keep Kobalte's anatomy; visual props sit on the root and on the part that draws the box.** `TextField` takes `size` and `variant` (outline, faded, headless) and shares them with its parts through a context; `TextField.Input` takes `icon`, `endIcon`, `startSlot`, `endSlot`, `prefix`, and `suffix` and renders the control box around the `<input>` (`class` and `style` go to the box, the rest to the input); `TextField.TextArea` is the box itself. There is no separate `TextArea` export (D5 named one): Kobalte's root already serves both, and one more root would duplicate it. `OtpField` takes Kobalte's `maxLength` (not Reshaped's `valueLength`) and `mode` (`numeric`, `alphabetic`, `alphanumeric`), which sets Kobalte's `pattern` and the input mode; its cells are the `control` box made square, as tall as a Button of that size. `FileField.Trigger` and `.ItemDeleteTrigger` are Buttons through Kobalte's `as`, so they take every Button prop. Reshaped's `ghost` text field variant and `rounded`, `startSlotPadding`, `endSlotPadding`, and `focused` props are left out. Rejected: a Reshaped-style one-piece TextField with a `label` prop, it would hide Kobalte's parts; putting size on every part, it repeats the prop.
- **D21 (2026-12-02, phase 4): three Kobalte form-part defects are worked around in the wrapper, not patched.** (1) The OTP input is not labelled or described by its Label, Description, or ErrorMessage: each wrapper part tells the root it is mounted and the input points at the ids Kobalte generates. (2) The FileField root and its file input share one id, so the label pointed at the root: the root hands the input an id of its own and the label points at it. (3) Kobalte's dropzone is a focusable `role="button"` named "dropzone", which nests the trigger button inside it: the dropzone is a plain group and the trigger is the one tab stop. Also filed: FileField's root puts its own props on the DOM as attributes (`maxfiles`, `translations`, …), and the OTP field reads `maxLength` and `onComplete` in effect callbacks, which Solid reports as `STRICT_READ_UNTRACKED` for a reactive prop (the OTP stories pass literals and one opts out, the unit tests pass plain values). Rejected: replacing the Kobalte parts with hand-built ones, the plan builds on the primitives.

### Shape and enforcement points

| What                 | Where                                                                        | The record                                                             |
| -------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Build order (D1)     | `audit/audit-00001-…` (phase 1); this plan's phases                          | The verified graph and waves.                                          |
| Foundations (D2, D3) | `styling.md`, "Tokens" and "Kobalte"; `.storybook/stories/design-system.mdx` | Control box, field, surface, menu item, `Icon` and its Keyline source. |
| Prop split (D4, D5)  | `styling.md`, "Kobalte"; `architecture.md`, Kobalte record                   | State from Kobalte, visuals from Reshaped, Kobalte anatomy.            |
| Components           | `DESIGN.md`, "Components"; `CHANGELOG.md`, "Unreleased"                      | One line per component, in the phase that lands it.                    |
| Roadmap              | `roadmap-00001`, RI-1 and RI-2                                               | RI-1 `taken (plan-00002)`, then `landed`; Icon leaves RI-2.            |

### Execution rules

- **Starts after `plan-00001-storybook-setup.md` is `done`** (it is; the plan is in `archive/`).
- **Atomic commit per phase**, authorized by the owner's per-phase go-ahead; each phase names its message. After the last phase the agent recommends the closing commit.
- **Execution waits for "continue with phase N".** Phase 1 moved no component (D7), so phase 2 needs no order approval.
- **Within a phase, components are built in the order listed**, since later ones may compose earlier ones.
- **Owner grant (2026-12-02): the executor decides open design questions without asking and records each as a dated decision.** It still stops when a gate fails outside the phase's scope or a new dependency would be needed.
- **Read the docs first**: Kobalte's `llms.txt` and component page, Solid's skills, Vanilla Extract's docs; `node_modules` wins on a conflict.
- **Branch**: `solid-v2` unless the owner names another.
- **No new dependency, no compatibility shim, no new token**: a component that needs one stops the phase and asks. The one exception is D3's `unplugin-icons` and `@iconify-json/keyline-icons`, installed in phase 2 and listed in `rules.md`, "Approved".
- **Every component, the same contract**: its Kobalte primitive; tokens only; state from Kobalte data attributes via `componentStateStyles`; visual props as recipe variants that never reach the DOM; polymorphic root; props read, never destructured; `/** */` comments; sample data from Dan Brown or Harry Potter; the `TODO` doc block replaced by a doc block naming the Kobalte and Reshaped references.
- **Every component, the same checks**: `<name>.test.tsx` (role and accessible name, prop leakage, one state transition after `flush()`, `expectNoDiagnostics` on an interaction) and `<name>.stories.tsx` (D6), green under the Storybook a11y gate.
- **Riskiest phase is 8 (overlays)**: portals, focus trap, scroll lock. Undo: revert the phase commit; phase 9 waits for phase 8 to be green.

### Phases

1. **Dependency audit and build order**: re-verify the graph above against `reshaped@4.3.0` source and Kobalte 2.0 dist; settle the open points (Reshaped Checkbox's indeterminate mark, Tooltip group delays against Kobalte tooltip, the tooltip surface inversion, Calendar's first weekday from `UIProvider`'s locale, whether Kobalte menus use `dismissable-layer`); write `audit/audit-00001-component-dependencies.md` with the verified waves. Validation: every row cites `file:line`; the waves have no back edge (each dependency sits in an earlier phase). _Commit: `docs: audit component dependencies and fix the build order`._
2. **Shared foundations**: install `unplugin-icons` and `@iconify-json/keyline-icons` and add `Icons({ compiler: 'solid', scale: 1 })` to `vite.config.ts` and `.storybook/vite.config.ts` (D3); `control`, `field`, `surface` (with the inverted variant, D10), `menuItem` in `utils.css.ts` (D2); `src/components/extra/icon/` with `Icon` (D3); stories for Icon and a story per recipe; the Keyline credit in `README.md` and `DESIGN.md`. Validation: matrix; `grep -cE "export const (control|field|surface|menuItem)" src/styles/utils.css.ts` is 4; `pnpm build` bundles only the icons used; a Button and a `control` box of each size have equal heights. _Commit: `feat(styles): add control, field, surface, and menu item recipes with the icon set`._
3. **Wave 1, leaves**: Divider (`vertical`, `blank`, label), Skeleton (`variant`, `width`, `height`, `borderRadius`), Badge (variants, colours, sizes, `rounded`, `icon`, `onDismiss`), Link (`variant`, `color`, `icon`), Image (`width`, `height`, `aspectRatio`, `borderRadius`, `fallback`) and Avatar (`src`, `initials`, `icon`, `size`, `color`, `variant`, `squared`), Card (`padding`, `elevated`, `selected`, `href`, `onClick`), Alert (`color`, `icon`, `title`, `actionsSlot`, `inline`, `bleed`), Progress (`value`, `min`, `max`, `size`, `color`), Resizable (handle look, `direction`). _Commit: `feat(components): add divider, skeleton, badge, link, image, card, alert, progress, and resizable`._
4. **Wave 2, text inputs**: TextField and TextArea (`size`, `variant` outline/faded/headless, `icon`, `endIcon`, `startSlot`, `endSlot`, `prefix`, `suffix`), OtpField (`valueLength`, `size`, `mode`), FileField (drop zone, `inline`). Validation adds: a TextField and a Button of each size have equal heights (`getBoundingClientRect`); `[data-invalid]` shows the critical border. _Commit: `feat(components): add text-field, otp-field, and file-field`._
5. **Wave 2, choice controls**: Checkbox and CheckboxGroup (`size`, indeterminate), RadioGroup (`size`, `direction`), Switch (`size`), Slider (`range`, `step`, `size`, value labels), ToggleButton (Button looks with `[data-pressed]`). Validation adds: `Space` and arrow keys change each control. _Commit: `feat(components): add checkbox, radio-group, switch, slider, and toggle-button`._
6. **Disclosure and navigation**: Collapsible (height animation, none under reduced motion), then Accordion on it, Tabs (`variant` bordered/pills/pills-elevated/borderless, `size`, `direction`, `itemWidth`), Breadcrumbs (`separator`, `color`, collapsed items), Pagination (`total`, `previousAriaLabel`, `nextAriaLabel`). Validation adds: arrow keys switch tabs and accordion items. _Commit: `feat(components): add collapsible, accordion, tabs, breadcrumbs, and pagination`._
7. **Wave 3, composites**: NumberField on TextField (stepper buttons), ToggleGroup on ToggleButton (`selectionMode`, `orientation`), Calendar (`selectionMode`, `minValue`, `maxValue`; first weekday from the locale, D11). _Commit: `feat(components): add number-field, toggle-group, and calendar`._
8. **Wave 4, overlays**: Popover (`position`, `width`, `padding`, `variant`), Tooltip (`position`, `text`; D9), Dialog (Modal centred: `size`, `padding`), Drawer (Modal sides: `position`, `size`), Toast (`color`, `icon`, `title`, `actionsSlot`, region `position`, `timeout`); z-index from `zIndex`, motion from `duration`/`easing`, none under reduced motion. Validation adds: a Dialog traps focus, closes on `Escape`, returns focus to its trigger, and locks page scroll. Undo: revert the commit. _Commit: `feat(components): add popover, tooltip, dialog, drawer, and toast`._
9. **Wave 5, menus and pickers**: DropdownMenu (items, sections, separators, sub-menus, checkbox and radio items, `size`), ContextMenu on its stylesheet, Select (`control` trigger, `placeholder`, `startSlot`), Combobox (Autocomplete look). Validation adds: a Select opens with `ArrowDown`, picks "Sophie Neveu", closes with focus on the trigger; `Escape` closes a sub-menu first; `grep -rl "TODO: Reshaped parity, phase 1." src/components/core` returns nothing. _Commit: `feat(components): add dropdown-menu, context-menu, select, and combobox`._
10. **Docs sync, ledger close, handover**: the rows in "Shape and enforcement points"; `README.md` features; roadmap RI-1 to `landed (<hash>)`; this plan to `done` and `archive/`; index rows; a handover. Validation: every export and path the docs name resolves; index statuses match the status lines. _Commit: `docs: record the Reshaped parity components and close plan-00002`._
11. **Final validation**: the matrix over the tree. _Commit: none if green._

### Test matrix

| What        | How                                                                     | Green                                                           |
| ----------- | ----------------------------------------------------------------------- | --------------------------------------------------------------- |
| Types       | `pnpm typecheck`                                                        | 0 errors                                                        |
| Format/lint | `pnpm check`                                                            | No drift, 0 findings                                            |
| Unit        | `pnpm test --project unit src/components/core/<name>`                   | Role, prop leakage, state transition, keyboard path             |
| Stories     | `pnpm test --project storybook`                                         | Every story renders, plays, passes a11y at `error`, no overflow |
| Diagnostics | `expectNoDiagnostics` in each new test; no `[CODE]` in the console      | None fired                                                      |
| Raw values  | `grep -nE "#[0-9a-fA-F]{3,8}\|[0-9]+px" src/components/core/*/*.css.ts` | No new hits beyond Button's                                     |
| Build       | `pnpm build` and `pnpm storybook:build`                                 | Both build                                                      |
| Live check  | `pnpm storybook`, the phase's stories in light and dark, by keyboard    | Each matches its Reshaped look; focus ring visible              |
| E2E         | n/a: no app route changes; stories run in Chromium                      | n/a                                                             |

### Explicitly out of scope

- **Kobalte folders without a Reshaped counterpart** (alert-dialog, colour fields, date-field, date-picker, hover-card, menubar, meter, navigation-menu, rating, search, segmented-control, separator, statistic, steps, time-field): they keep their placeholders.
- **RI-2 components** other than Icon: parked until the owner opens RI-2.
- **Demo pages**: they keep using Button, View, and Text; adopting new components there is a separate request.
- **Server rendering** of overlays: `vite.config.ts` keeps `ssr: false`.
