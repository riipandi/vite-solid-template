---
status: awaiting-approval
created: 2026-12-02T05:42:32+07:00
updated: 2026-12-02T06:12:32+07:00
phases:
  - id: 1
    title: Dependency audit and build order
    status: pending
    note: none (plan-00001 is done)
  - id: 2
    title: Shared foundations (glyphs, control, field, surface, menu-item)
    status: pending
    note: none
  - id: 3
    title: Wave 1, leaves (divider, skeleton, badge, link, image, card, alert, progress, resizable)
    status: pending
    note: none
  - id: 4
    title: Wave 2, text inputs (text-field, otp-field, file-field)
    status: pending
    note: none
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
- **No icon source**: `package.json` has no icon package.
- **Storybook**: set up by `plan-00001-storybook-setup.md` (`.storybook/`, `pnpm storybook`); Button, View, Text, and ThemeToggle have stories, and the 54 placeholder stories are deleted. A component's story lands with the component.
- **Dependency audit (researcher, 2026-12-02)**: Reshaped's composition read from `reshaped@4.3.0` (MIT) `dist/components/*`, Kobalte's from `node_modules/@kobalte/core/dist/*`. Its graph is the order below; phase 1 re-verifies it and records it.

### Dependency graph (input to phase 1)

| Component     | Composes (Reshaped)                                                | Needs from foundations                     |
| ------------- | ------------------------------------------------------------------ | ------------------------------------------ |
| divider       | Text label                                                         | none                                       |
| skeleton      | View                                                               | none                                       |
| badge         | Icon (Close), Text                                                 | glyphs                                     |
| link          | Icon                                                               | none                                       |
| image         | none (Avatar uses Kobalte `image`)                                 | none                                       |
| card          | View, actionable                                                   | none                                       |
| alert         | Icon, Text, View                                                   | none                                       |
| progress      | none                                                               | none                                       |
| resizable     | View                                                               | none                                       |
| text-field    | FormControl, Icon                                                  | control, field                             |
| otp-field     | FormControl, Text                                                  | control, field                             |
| file-field    | View                                                               | field                                      |
| checkbox      | FormControl, Icon (Checkmark)                                      | field, glyphs                              |
| radio-group   | FormControl, Text                                                  | field                                      |
| switch        | FormControl, Text                                                  | field                                      |
| slider        | FormControl, Text                                                  | field                                      |
| toggle-button | Button                                                             | none                                       |
| collapsible   | Expandable                                                         | none                                       |
| accordion     | collapsible, Icon (ChevronDown)                                    | glyphs                                     |
| tabs          | Icon (scroll chevrons)                                             | glyphs                                     |
| breadcrumbs   | Button, Link, Icon (ChevronRight, DotsHorizontal)                  | glyphs                                     |
| pagination    | Button, Icon (ChevronLeft/Right)                                   | glyphs                                     |
| number-field  | text-field, Icon (ChevronUp/Down, Plus, Minus)                     | control, field, glyphs                     |
| toggle-group  | toggle-button                                                      | none                                       |
| calendar      | Button, Icon (ChevronLeft/Right)                                   | glyphs                                     |
| popover       | Flyout, Dismissible (Button + Close)                               | surface, glyphs                            |
| tooltip       | Flyout, inverted surface                                           | surface                                    |
| dialog        | Overlay, Text                                                      | surface                                    |
| drawer        | dialog                                                             | surface                                    |
| toast         | Button, Icon, View, Text                                           | surface                                    |
| dropdown-menu | Popover look, MenuItem, Icon (ChevronRight)                        | surface, menu-item, glyphs                 |
| context-menu  | dropdown-menu                                                      | surface, menu-item                         |
| select        | DropdownMenu items, FormControl, Icon (Checkmark, ChevronVertical) | control, field, surface, menu-item, glyphs |
| combobox      | DropdownMenu, TextField                                            | control, field, surface, menu-item         |

### Decisions

- **D1 (2026-12-02): build in waves from the dependency graph, after an audit phase.** Wave 1 holds leaves; wave 2 needs only the foundations; wave 3 composes a wave-2 component (number-field on text-field, toggle-group on toggle-button, accordion on collapsible); wave 4 adds overlays; wave 5 the menus and pickers. Phase 1 re-verifies the graph and fixes the order before any code. The cost: one audit phase before the first component. Rejected: grouping by family alone, it put pickers before the surface they need (the previous draft of this plan).
- **D2 (2026-12-02): five shared foundations land before any component**, in `src/styles/utils.css.ts` unless named otherwise: `control` (box height, padding, border, radius per `ControlSize`, from Button's units), `field` (label, description, and error message styles for Kobalte's form-control parts), `surface` (raised and overlay background, border, shadow, radius; an inverted variant for tooltip), `menuItem` (shared by select, combobox, dropdown-menu, context-menu), and the glyphs. State comes from `componentStateStyles` (`[data-invalid]`, `[data-disabled]`, `[data-highlighted]`, `[data-focus-visible]`). The surface and menu-item recipes break the picker-to-menu dependency: it becomes a style dependency, not a component one. Rejected: building them inside the first consumer, which moves code later.
- **D3 (2026-12-02): glyphs are inline SVG components in `src/components/extra/icon/`**, with an `Icon` wrapper at Reshaped Icon parity (`svg`, `size`, `color`, `autoWidth`). Set: ChevronDown, ChevronUp, ChevronLeft, ChevronRight, ChevronVertical, Checkmark, Minus (checkbox indeterminate, number-field), Plus, Close, DotsHorizontal. This takes Icon out of RI-2. Alert and Toast take a user-supplied `icon`. Rejected: an icon package, a new dependency.
- **D4 (2026-12-02): behaviour and state props from Kobalte, visual props from Reshaped.** State and events keep Kobalte's names (`open`/`onOpenChange`, `value`/`defaultValue`/`onChange`, `checked`, `disabled`, `validationState`); visual props take Reshaped's (`size`, `variant`, `color`, `position`, `padding`, `elevated`, `rounded`). Multi-part components export Kobalte's anatomy as a namespace (`Tabs.List`, `Tabs.Trigger`, `Tabs.Content`), each part polymorphic. Rejected: Reshaped state names over Kobalte, a translation layer that hides Kobalte's docs.
- **D5 (2026-12-02): export names follow the Kobalte folder** (`Dialog`, `Drawer`, `Collapsible`, `Combobox`, `FileField`, `OtpField`, `Progress`); Reshaped extras live beside their primitive: `CheckboxGroup` in `checkbox/` (hand-built over Kobalte `Checkbox`, since Kobalte has no group), `Avatar` in `image/` (on Kobalte `image`, while `Image` is a plain `<img>` wrapper), `TextArea` in `text-field/`.
- **D6 (2026-12-02): every component lands with its stories** (`<name>.stories.tsx`: a `Playground` with controls, one story per visual prop, a `play` for its keyboard path), which replaces a showcase route.

### Shape and enforcement points

| What                 | Where                                                         | The record                                                  |
| -------------------- | ------------------------------------------------------------- | ----------------------------------------------------------- |
| Build order (D1)     | `audit/audit-00001-…` (phase 1); this plan's phases           | The verified graph and waves.                               |
| Foundations (D2, D3) | `styling.md`, "Tokens" and "Kobalte"; `.storybook/stories/design-system.mdx` | Control box, field, surface, menu item, glyph set.          |
| Prop split (D4, D5)  | `styling.md`, "Kobalte"; `architecture.md`, Kobalte record    | State from Kobalte, visuals from Reshaped, Kobalte anatomy. |
| Components           | `DESIGN.md`, "Components"; `CHANGELOG.md`, "Unreleased"       | One line per component, in the phase that lands it.         |
| Roadmap              | `roadmap-00001`, RI-1 and RI-2                                | RI-1 `taken (plan-00002)`, then `landed`; Icon leaves RI-2. |

### Execution rules

- **Starts after `plan-00001-storybook-setup.md` is `done`** (it is; the plan is in `archive/`).
- **Atomic commit per phase**, authorized by the owner's per-phase go-ahead; each phase names its message. After the last phase the agent recommends the closing commit.
- **Execution waits for "continue with phase N".** Phase 1 may move a component between phases; the owner approves the changed order before phase 2.
- **Within a phase, components are built in the order listed**, since later ones may compose earlier ones.
- **Branch**: `solid-v2` unless the owner names another.
- **No new dependency, no compatibility shim, no new token**: a component that needs one stops the phase and asks.
- **Every component, the same contract**: its Kobalte primitive; tokens only; state from Kobalte data attributes via `componentStateStyles`; visual props as recipe variants that never reach the DOM; polymorphic root; props read, never destructured; `/** */` comments; sample data from Dan Brown or Harry Potter; the `TODO` doc block replaced by a doc block naming the Kobalte and Reshaped references.
- **Every component, the same checks**: `<name>.test.tsx` (role and accessible name, prop leakage, one state transition after `flush()`, `expectNoDiagnostics` on an interaction) and `<name>.stories.tsx` (D6), green under the Storybook a11y gate.
- **Riskiest phase is 8 (overlays)**: portals, focus trap, scroll lock. Undo: revert the phase commit; phase 9 waits for phase 8 to be green.

### Phases

1. **Dependency audit and build order**: re-verify the graph above against `reshaped@4.3.0` source and Kobalte 2.0 dist; settle the open points (Reshaped Checkbox's indeterminate mark, Tooltip group delays against Kobalte tooltip, the tooltip surface inversion, Calendar's first weekday from `UIProvider`'s locale, whether Kobalte menus use `dismissable-layer`); write `audit/audit-00001-component-dependencies.md` with the verified waves. Validation: every row cites `file:line`; the waves have no back edge (each dependency sits in an earlier phase). _Commit: `docs: audit component dependencies and fix the build order`._
2. **Shared foundations**: `control`, `field`, `surface`, `menuItem` in `utils.css.ts` (D2); `src/components/extra/icon/` with `Icon` and the D3 glyphs; stories for Icon and a story per recipe. Validation: matrix; `grep -cE "export const (control|field|surface|menuItem)" src/styles/utils.css.ts` is 4. _Commit: `feat(styles): add control, field, surface, and menu item recipes with the icon set`._
3. **Wave 1, leaves**: Divider (`vertical`, `blank`, label), Skeleton (`variant`, `width`, `height`, `borderRadius`), Badge (variants, colours, sizes, `rounded`, `icon`, `onDismiss`), Link (`variant`, `color`, `icon`), Image (`width`, `height`, `aspectRatio`, `borderRadius`, `fallback`) and Avatar (`src`, `initials`, `icon`, `size`, `color`, `variant`, `squared`), Card (`padding`, `elevated`, `selected`, `href`, `onClick`), Alert (`color`, `icon`, `title`, `actionsSlot`, `inline`, `bleed`), Progress (`value`, `min`, `max`, `size`, `color`), Resizable (handle look, `direction`). _Commit: `feat(components): add divider, skeleton, badge, link, image, card, alert, progress, and resizable`._
4. **Wave 2, text inputs**: TextField and TextArea (`size`, `variant` outline/faded/headless, `icon`, `endIcon`, `startSlot`, `endSlot`, `prefix`, `suffix`), OtpField (`valueLength`, `size`, `mode`), FileField (drop zone, `inline`). Validation adds: a TextField and a Button of each size have equal heights (`getBoundingClientRect`); `[data-invalid]` shows the critical border. _Commit: `feat(components): add text-field, otp-field, and file-field`._
5. **Wave 2, choice controls**: Checkbox and CheckboxGroup (`size`, indeterminate), RadioGroup (`size`, `direction`), Switch (`size`), Slider (`range`, `step`, `size`, value labels), ToggleButton (Button looks with `[data-pressed]`). Validation adds: `Space` and arrow keys change each control. _Commit: `feat(components): add checkbox, radio-group, switch, slider, and toggle-button`._
6. **Disclosure and navigation**: Collapsible (height animation, none under reduced motion), then Accordion on it, Tabs (`variant` bordered/pills/pills-elevated/borderless, `size`, `direction`, `itemWidth`), Breadcrumbs (`separator`, `color`, collapsed items), Pagination (`total`, `previousAriaLabel`, `nextAriaLabel`). Validation adds: arrow keys switch tabs and accordion items. _Commit: `feat(components): add collapsible, accordion, tabs, breadcrumbs, and pagination`._
7. **Wave 3, composites**: NumberField on TextField (stepper buttons), ToggleGroup on ToggleButton (`selectionMode`, `orientation`), Calendar (`range`, `min`, `max`, first weekday). _Commit: `feat(components): add number-field, toggle-group, and calendar`._
8. **Wave 4, overlays**: Popover (`position`, `width`, `padding`, `variant`), Tooltip (`position`, `text`), Dialog (Modal centred: `size`, `padding`), Drawer (Modal sides: `position`, `size`), Toast (`color`, `icon`, `title`, `actionsSlot`, region `position`, `timeout`); z-index from `zIndex`, motion from `duration`/`easing`, none under reduced motion. Validation adds: a Dialog traps focus, closes on `Escape`, returns focus to its trigger, and locks page scroll. Undo: revert the commit. _Commit: `feat(components): add popover, tooltip, dialog, drawer, and toast`._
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
