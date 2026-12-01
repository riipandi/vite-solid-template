---
title: 'Audit: component dependencies for the Reshaped parity build order'
status: completed
created_at: 2026-12-02T06:21:05+07:00
updated_at: 2026-12-02T06:21:05+07:00
completed_at: 2026-12-02T06:21:05+07:00
scope:
  type: feature
  feature: 'component dependency graph (plan-00002 phase 1)'
  paths:
    - src/components/core
    - src/styles
    - node_modules/@kobalte/core/dist
    - node_modules/@kobalte/vanilla-extract/dist
    - node_modules/@solidjs/vite-plugin/dist
  exclusions:
    - the 21 Kobalte folders with no Reshaped counterpart, and the RI-2 components
    - behaviour, accessibility, and security of the components (they do not exist yet)
stack:
  languages: [typescript, css]
  frameworks: [solid-2.0, kobalte, vanilla-extract, vite]
  datastores: []
repo:
  branch: solid-v2
  commit: db0ac49
  working_tree_clean: true
environment:
  executed: [source-reading, tarball-inspection]
  not_run: [typecheck, lint, tests, build, pnpm-audit, live-check]
baseline:
  typecheck: not_run
  lint: not_run
  tests: not_run
  build: not_run
  e2e: not_available
  dependency_scan: not_run
  secret_scan: not_run
  diagnostics: not_run
findings:
  total: 6
  by_severity: { critical: 0, high: 0, medium: 1, low: 3, info: 2 }
  by_status: { open: 0, fixed: 6, deferred: 0, wont_fix: 0, false_positive: 0 }
  verified: 6
  unverified: 0
cleanup_candidates: 0
optimization_opportunities: 0
open_questions: 0
tests_added: 0
standards: []
generated_by: deep-audit
---

# Audit: component dependencies for the Reshaped parity build order

## Executive summary

- The build order in `plan-00002-reshaped-parity-components.md` holds: no wave depends on a component built in a later phase. Six rows of the plan's graph were incomplete and one foundations detail was wrong; none moves a component between phases.
- Findings: 0 critical, 0 high, 1 medium, 3 low, 2 info; all verified against the sources and recorded in the plan the same day.
- Fix first: (1) the tooltip surface cannot be inverted with a `data-theme` attribute on a subtree, because dark tokens exist only under `:root` (F-03); (2) `[data-focus-visible]` does not exist in Kobalte or in `componentStateStyles` (F-02); (3) the Keyline glyph route needs a Solid plugin and type check proof in phase 2 (F-06).

Sources read:

- **Reshaped** `reshaped@4.3.0` (MIT), from the npm tarball (`npm pack reshaped@4.3.0`), extracted into a scratch directory outside the repository; reshaped is not installed and is not a dependency. Paths below are `dist/components/<Name>/<file>.js:<line>` inside that tarball. The checkout under `/private/tmp/reshaped-src` is `4.4.0-canary.6`, so it was not used.
- **Kobalte** `@kobalte/core@2.0.0` from `node_modules/@kobalte/core/dist` (`pnpm-lock.yaml:587`), paths shortened to `kobalte/<folder>/<file>:<line>`. Its `exports` is the single wildcard `./*` (`package.json`), so every folder resolves as `@kobalte/core/<folder>`.
- **`@kobalte/vanilla-extract@0.5.0`** `dist/index.mjs`, **`@solidjs/vite-plugin@3.0.1`** `dist/esm/index.mjs`.
- **Keyline** `unplugin-icons@24.0.0` and `@iconify-json/keyline-icons@1.2.27` (both MIT), tarballs read in a scratch directory; neither is installed yet.

## Scope and flow inventory

The audited flow is the dependency edge: component A needs component or style B before it can be built. Edges come from two sources and are not the same thing:

1. **Reshaped composition**: which Reshaped components another one imports (the look it must reproduce).
2. **Kobalte composition**: which Kobalte folders another one imports (the behaviour it inherits).

An edge matters to the order only when this project's component must import another component of this project. Where Reshaped composes a component but the Kobalte counterpart is self-contained, the edge is a style edge (a shared recipe), not an import.

## Verified dependency graph

Each row: what the Reshaped component imports (cited at its import line), what the Kobalte folder imports from another component folder, and the earliest phase that may build it. "Plan" marks a difference from the plan's table.

| Component     | Reshaped imports (file:line)                                                                                                                                                                                                                    | Kobalte imports (file:line)                                                           | Needs (project)                                 | Phase | Plan                                                                    |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ----------------------------------------------- | ----- | ----------------------------------------------------------------------- |
| divider       | Text (`Divider/Divider.js:3`)                                                                                                                                                                                                                   | none                                                                                  | `Text` (built)                                  | 3     | same                                                                    |
| skeleton      | View (`Skeleton/Skeleton.js:3`)                                                                                                                                                                                                                 | none                                                                                  | `View` (built)                                  | 3     | same                                                                    |
| badge         | Actionable (`Badge/Badge.js:5`), Icon (`:6`), Text (`:7`), Close (`:9`)                                                                                                                                                                         | none (`Root` only)                                                                    | Icon                                            | 3     | adds Actionable (a button inside the badge, no component)               |
| link          | Actionable (`Link/Link.js:4`), Icon (`:5`)                                                                                                                                                                                                      | none                                                                                  | Icon                                            | 3     | needs the Icon wrapper, not a glyph                                     |
| image, Avatar | Image has none; Avatar imports Icon (`Avatar/Avatar.js:3`), Image (`:4`), View (`:5`)                                                                                                                                                           | none                                                                                  | Icon (Avatar fallback)                          | 3     | Avatar needs Icon; both live in `image/` (D5), so no edge across phases |
| card          | Actionable (`Card/Card.js:4`), View (`:5`)                                                                                                                                                                                                      | none                                                                                  | `View` (built), `surface`                       | 3     | needs `surface` (border, radius, shadow, elevation)                     |
| alert         | Icon (`Alert/Alert.js:2`), Text (`:3`), View (`:4`); no glyph import                                                                                                                                                                            | none                                                                                  | Icon                                            | 3     | same                                                                    |
| progress      | ProgressBar: none                                                                                                                                                                                                                               | `meter` (`progress/FVpzsZqF.jsx:4`, internal)                                         | none                                            | 3     | same                                                                    |
| resizable     | View (`Resizable/Resizable.js:5`, `ResizableHandle.js:5`)                                                                                                                                                                                       | none                                                                                  | `View` (built)                                  | 3     | same                                                                    |
| text-field    | Icon (`TextField/TextField.js:6`); FormControl through `useFormControl` (`:5`)                                                                                                                                                                  | none                                                                                  | Icon, `control`, `field`                        | 4     | same                                                                    |
| otp-field     | PinField: Text (`PinField/PinFieldControlled.js:5`), View (`:6`), FormControl (`:4`)                                                                                                                                                            | none                                                                                  | `field`, `control`                              | 4     | adds View                                                               |
| file-field    | FileUpload: HiddenVisually (`FileUpload/FileUpload.js:4`), View (`:5`); no FormControl                                                                                                                                                          | none                                                                                  | `field`                                         | 4     | same (Kobalte supplies Label, Description, ErrorMessage parts)          |
| checkbox      | HiddenInput (`Checkbox/Checkbox.js:7`), Icon (`:8`), Text (`:9`), Checkmark (`:12`), CheckboxGroup context (`:5`), FormControl (`:6`)                                                                                                           | none (no group part: `checkbox/index.js:1`)                                           | Icon, `field`                                   | 5     | same                                                                    |
| radio-group   | Radio: HiddenInput (`Radio/Radio.js:5`), Text (`:7`), FormControl (`:4`)                                                                                                                                                                        | none                                                                                  | `field`                                         | 5     | same                                                                    |
| switch        | Text (`Switch/Switch.js:5`), FormControl (`:4`)                                                                                                                                                                                                 | none                                                                                  | `field`                                         | 5     | same                                                                    |
| slider        | Text (`Slider/SliderThumb.js:5`), Theme inverted (`:6`, `:17`), FormControl (`SliderControlled.js:6`)                                                                                                                                           | none                                                                                  | `field`, `surface` (inverted)                   | 5     | adds the inverted surface for the value label (F-03)                    |
| toggle-button | Button (`ToggleButton/ToggleButtonControlled.js:3`), ToggleButtonGroup context (`:4`)                                                                                                                                                           | `button` (`toggle-button/BPTy2l0M.jsx:4`, internal)                                   | `Button` (built)                                | 5     | same                                                                    |
| collapsible   | Expandable: none                                                                                                                                                                                                                                | `button` (internal)                                                                   | none                                            | 6     | same                                                                    |
| accordion     | Expandable (`Accordion/AccordionContent.js:4`), Actionable (`AccordionTrigger.js:5`), Icon (`:6`), View (`:7`), ChevronDown (`:8`)                                                                                                              | `collapsible` (`accordion/CSfWLvTL.jsx:4`)                                            | collapsible, Icon                               | 6     | same; adds Actionable, View                                             |
| tabs          | Actionable (`Tabs/TabsItem.js:5`), HiddenInput (`:6`), Icon (`:7`), Text (`:8`), ChevronLeft and ChevronRight (`TabsList.js:12-13`)                                                                                                             | none                                                                                  | Icon                                            | 6     | adds Actionable, HiddenInput, Text (primitives, no component)           |
| breadcrumbs   | Link (`Breadcrumbs/BreadcrumbsItem.js:2`), Button (`Breadcrumbs.js:5`), Icon (`:6`), Text (`:7`), View (`:8`), ChevronRight (`:9`), DotsHorizontal (`:10`)                                                                                      | `link` (`breadcrumbs/DzEo1ifc.jsx:3`)                                                 | link (phase 3), `Button`, Icon                  | 6     | same                                                                    |
| pagination    | Button (`Pagination/PaginationControlled.js:3`), View (`:4`), ChevronLeft and ChevronRight (`:6-7`)                                                                                                                                             | `button` (internal)                                                                   | `Button` (built), Icon                          | 6     | same                                                                    |
| number-field  | TextField (`NumberField/NumberFieldControlled.js:7`), Actionable (`:4`), Icon (`:6`), ChevronDown, ChevronUp, Minus, Plus (`:13-16`)                                                                                                            | none (own input; no `text-field` import)                                              | `control`, `field`, Icon; text-field's styles   | 7     | same; the reuse is of styles, not of the component (F-05)               |
| toggle-group  | Button (`ToggleButtonGroup/ToggleButtonGroupControlled.js:4`)                                                                                                                                                                                   | `toggle-button` (`toggle-group/DQk65IjC.jsx:6`)                                       | toggle-button (phase 5)                         | 7     | same                                                                    |
| calendar      | Button (`Calendar/CalendarControls.js:3`), Hidden (`:4`), HiddenVisually (`:5`), Text (`:6`), View (`:7`), ChevronLeft and ChevronRight (`:9-10`), Actionable (`CalendarDate.js:4`)                                                             | `button` (`calendar/UpGbVxD8.jsx:7`, internal)                                        | `Button` (built), Icon                          | 7     | same                                                                    |
| popover       | Flyout (`Popover/index.js:1`), Dismissible (`Popover/Popover.js:3`; Dismissible imports Button `Dismissible/Dismissible.js:4` and Close `:5`)                                                                                                   | `button`, `dismissable-layer` (`popover/Bb1QvrB3.jsx:11`)                             | `Button` (built), Icon, `surface`               | 8     | same                                                                    |
| tooltip       | Flyout (`Tooltip/Tooltip.js:3`), inverted colour mode (`:6`, `:11`)                                                                                                                                                                             | `dismissable-layer` (`tooltip/BczNxEFn.jsx:5`)                                        | `surface` (inverted)                            | 8     | same                                                                    |
| dialog        | Modal: Overlay (`Modal/Modal.js:5`), Text (`:6`)                                                                                                                                                                                                | `button`, `dismissable-layer` (`dialog/BKWwIgUb.jsx:8`)                               | `surface`, Icon (close)                         | 8     | same                                                                    |
| drawer        | Modal side positions (`Modal.module.css`)                                                                                                                                                                                                       | `dialog` (`drawer/index.jsx:1`, `drawer/t8cVDdi0.jsx:3`)                              | dialog (same phase, built first)                | 8     | same                                                                    |
| toast         | Button (`Toast/Toast.js:5`), Icon (`:6`), Text (`:7`), View (`:8`)                                                                                                                                                                              | `button`, `layer-stack`                                                               | `Button` (built), Icon, `surface`               | 8     | same                                                                    |
| dropdown-menu | MenuItem (`DropdownMenu/DropdownMenu.js:6`), Icon (`:5`), Popover (`:7`), ChevronRight (`:11`)                                                                                                                                                  | `menu-sub-trigger` (`dropdown-menu/index.jsx:2`), `separator`, `popper`; no `popover` | `surface`, `menuItem`, Icon                     | 9     | same; the Popover edge is a style edge (F-05)                           |
| context-menu  | DropdownMenu (`ContextMenu/ContextMenu.js:4`)                                                                                                                                                                                                   | `menu-sub-trigger` (`context-menu/index.jsx:2`); no `dropdown-menu`                   | dropdown-menu's stylesheet (same phase)         | 9     | same                                                                    |
| select        | DropdownMenu (`Select/SelectOption.js:3`, `SelectCustomControlled.js:4`), Actionable (`SelectTrigger.js:4`), Icon (`:7`), Text, View, Checkmark (`:10`), ChevronVertical (`SelectEndContent.js:4`), FormControl (`SelectCustomControlled.js:6`) | `listbox`, `button` (`select/FaLJFvQd.jsx:25`), `dismissable-layer` (`:11`)           | `control`, `field`, `surface`, `menuItem`, Icon | 9     | same                                                                    |
| combobox      | Autocomplete: DropdownMenu (`Autocomplete/Autocomplete.js:4`), TextField (`:5`)                                                                                                                                                                 | `combobox-base`, `listbox`, `button` (`combobox/CoBeqwnG.jsx:10`); no `text-field`    | `control`, `field`, `surface`, `menuItem`, Icon | 9     | same; style edges only (F-05)                                           |

Back-edge check: every "Needs" entry is a built component, a foundation (phase 2), or a component of an earlier phase (link 3 before breadcrumbs 6; toggle-button 5 before toggle-group 7; collapsible before accordion in phase 6; dialog before drawer in phase 8; dropdown-menu before context-menu in phase 9). There is no back edge, so the plan's phase order stands. A shortcut the order could take, number-field at phase 5 or 6, would move it before text-field's stylesheet is final; not worth it.

Reshaped's own Select and TextField share one box: `Select/Select.module.css` repeats TextField's `--size-*` metrics (min height is line height plus twice the vertical padding), and the same equals Button's box (small 16 + 2×6 = 28, medium 20 + 2×8 = 36, large 24 + 2×12 = 48, xlarge 24 + 2×16 = 56). That confirms one `control` recipe for text-field, select, combobox, and number-field, and that a Button and a control of one size share a height.

## Settled open points

Each is recorded in the plan as a dated decision.

1. **Checkbox indeterminate mark.** Reshaped draws a dash with a `span` (`Checkbox/Checkbox.js:33`, `.dash` in `Checkbox.module.css`: half the box width, 1.5px high) and sets the input's `indeterminate` (`:26-27`). Kobalte takes `indeterminate` (`kobalte/checkbox/P4Toip-h.jsx:149-150,168-174`), mounts `Checkbox.Indicator` while it is checked or indeterminate (`:71`), sets `data-indeterminate` (`:168`) and the native property (`:120-123`). The `Minus` glyph in the Indicator, styled from `[data-indeterminate]`, draws the same dash; no extra part is needed.
2. **Tooltip group delays.** Reshaped Tooltip turns on `groupTimeouts` when uncontrolled (`Tooltip/Tooltip.js:11-13`): the first hover waits 600 ms (`Flyout/Flyout.constants.js:1`), and a hover within 500 ms of a close opens at once (`Flyout/utilities/cooldown.js:6-12,22`). Kobalte's tooltip has the same mechanism built in: `openDelay` 700, `closeDelay` 300, `skipDelayDuration` 300, with a module-level skip timer shared by all tooltips (`kobalte/tooltip/BczNxEFn.jsx:101,111-113,148-151,189`). No group component is needed; the Tooltip sets `openDelay` 600 and `skipDelayDuration` 500 to match Reshaped. Touch: Reshaped sets `disableTouchTrigger` (`Tooltip.js:11`); phase 8 verifies that Kobalte's trigger ignores touch hover.
3. **Tooltip surface inversion.** Reshaped inverts by rendering the content in a `Theme` of the opposite colour mode (`Flyout/FlyoutContent.js:13,55`, `Theme/Theme.js:26-27`), then styles it with ordinary tokens (`Tooltip/Tooltip.module.css`). Here dark tokens are assigned only to `:root[data-theme="dark"]` and to `:root:not([data-theme])` under the OS preference (`src/styles/colors.css.ts:200-221`), so a `data-theme` on a subtree changes nothing. The inverted `surface` variant therefore re-assigns the colour contract with `assignVars(colors, colorValues[opposite])` (`colorValues` is exported, `colors.css.ts:175`) and picks the opposite set with three selectors: default (dark values), `:root[data-theme="dark"] &` (light values), and `:root:not([data-theme]) &` under `prefers-color-scheme: dark` (light values). The shadow contract has no exported per-mode values, so an inverted surface keeps the current mode's `overlayIntense`; on a dark or light fill the difference is the edge highlight only.
4. **Calendar first weekday.** Kobalte's calendar reads the locale from `useLocale()` unless the `locale` prop is set (`kobalte/calendar/UpGbVxD8.jsx:755-757`; prop at `kobalte/index/WUSd902Q.d.ts:281`) and takes the week start from `getWeekInfo(locale).firstDay`, native `Intl` first and a language table as fallback (`kobalte/date-math/bpA45fHw.jsx:58-75,136-141`). `UIProvider` is Kobalte's `I18nProvider` (`src/components/core/provider.tsx`), so the first weekday follows `UIProvider`'s locale with no extra prop. Reshaped's numeric `firstWeekDay` (`Calendar/Calendar.utils.d.ts:12`) has no Kobalte equivalent and is not carried over. The Kobalte names apply (D4): `selectionMode` (`single`, `multiple`, `range`), `minValue`, `maxValue`, `isDateUnavailable` (`kobalte/index/WUSd902Q.d.ts:240-297`).
5. **Menus and `dismissable-layer`.** Yes: both menus use it, through the shared `menu-sub-trigger` chunk (`dropdown-menu/index.jsx:2` and `context-menu/index.jsx:2` import it; the layer is at `menu-sub-trigger/DwkP3TZE.jsx:12,613`, with `bypassTopMostLayerCheck` for outside interaction). Escape is gated on the layer stack: only the top-most layer handles it (`kobalte/dismissable-layer/kexqONog.jsx:52-55`), so a sub-menu closes before its menu, which the phase 9 validation relies on. Popover, tooltip, dialog, select, and combobox use the same layer (`popover/Bb1QvrB3.jsx:11`, `tooltip/BczNxEFn.jsx:5`, `dialog/BKWwIgUb.jsx:8`, `select/FaLJFvQd.jsx:11`, `combobox-base/Dyv059Z5.jsx:9`).

## Findings

| ID   | Severity | Category | Location                                                     | Title                                                                              | Evidence                                  | Status |
| ---- | -------- | -------- | ------------------------------------------------------------ | ---------------------------------------------------------------------------------- | ----------------------------------------- | ------ |
| F-01 | low      | defect   | plan-00002, "Dependency graph"                               | Six rows omit imports; none adds an edge to a later phase                          | verified                                  | fixed  |
| F-02 | low      | defect   | plan-00002 D2                                                | `[data-focus-visible]` is not a Kobalte state nor a `componentStateStyles` key     | verified                                  | fixed  |
| F-03 | medium   | design   | `src/styles/colors.css.ts:200-221`, `SliderThumb.js:17`      | An inverted surface cannot use a subtree `data-theme`; slider needs it too         | verified                                  | fixed  |
| F-04 | low      | defect   | plan-00002 phase 7                                           | Calendar's "first weekday" is not a prop; it follows the locale                    | verified                                  | fixed  |
| F-05 | info     | design   | plan-00002, graph rows number-field, dropdown-menu, combobox | Reshaped composes components that Kobalte keeps separate; the edge is a style edge | verified                                  | fixed  |
| F-06 | info     | design   | plan-00002 D3                                                | Keyline Icons through `unplugin-icons` replace hand-written glyphs                 | verified (static); build proof in phase 2 | fixed  |

### F-01 Rows omit imports

- **Location**: the plan's dependency table against `Badge/Badge.js:5`, `Tabs/TabsItem.js:5-8`, `Link/Link.js:4`, `Avatar/Avatar.js:3-5`, `PinField/PinFieldControlled.js:6`, `Accordion/AccordionTrigger.js:5-8`.
- **Problem**: badge, link, tabs, accordion, otp-field, and Avatar import Actionable, HiddenInput, View, or Icon that the table does not list. `link` says it needs no foundation, yet it composes Icon, which is a phase 2 item.
- **Impact**: none on the order; Actionable and HiddenInput are Reshaped primitives that Kobalte's parts replace, and Icon is built in phase 2.
- **Fix**: the corrected table above replaces the plan's.
- **Status**: fixed (plan updated 2026-12-02).

### F-02 No `[data-focus-visible]`

- **Location**: plan D2 ("`[data-focus-visible]`"); `grep -rn "data-focus-visible" node_modules/@kobalte/core/dist` finds nothing; `node_modules/@kobalte/vanilla-extract/dist/index.d.ts` lists the supported states (`valid`, `invalid`, `required`, `disabled`, `readonly`, `checked`, `indeterminate`, `selected`, `pressed`, `expanded`, `closed`, `highlighted`, `current`).
- **Problem**: a rule written against `[data-focus-visible]` never matches.
- **Fix**: keyboard focus is `:focus-visible` (the `focusRing` already in `utils.css.ts:14-17`), or `:focus-within` for a wrapper around an input. D2 is corrected.
- **Status**: fixed.

### F-03 Inverted surface

- **Location**: `src/styles/colors.css.ts:200-221` (dark values only on `:root`), `Slider/SliderThumb.js:17` (the value label renders in an inverted `Theme`).
- **Problem**: Reshaped flips a subtree to the other colour mode; here that cannot be done by attribute. The slider's value label needs the same inverted surface as the tooltip, so the variant is needed in phase 5, not only phase 8.
- **Fix**: the `surface` recipe's inverted variant re-assigns the colour contract (settled point 3). It lands in phase 2.
- **Status**: fixed.

### F-04 Calendar first weekday

- Settled point 4. Phase 7's "first weekday" becomes locale-driven; the plan text names the Kobalte props.
- **Status**: fixed.

### F-05 Style edges

- **Location**: `NumberField/NumberFieldControlled.js:7`, `DropdownMenu/DropdownMenu.js:7`, `Autocomplete/Autocomplete.js:4-5` against the Kobalte import lists in the graph.
- **Problem**: the plan's wording ("NumberField on TextField", "Combobox on DropdownMenu") reads as a component import. Kobalte's number-field, combobox, and select import neither `text-field` nor `dropdown-menu`, so a component cannot wrap the other. The reuse is the `control`, `field`, `surface`, and `menuItem` recipes (D2), plus text-field's stylesheet for slots and icons where number-field needs them.
- **Impact**: none on the order; phase 7 keeps number-field after text-field so the stylesheet exists.
- **Status**: fixed (plan D2 and the phase text say "style").

### F-06 Keyline Icons

- **Owner change (2026-12-02):** glyphs come from Keyline Icons through `unplugin-icons`, replacing D3's hand-written SVG. Static verification:
  - `unplugin-icons@24.0.0` is `enforce: 'pre'`, resolves `~icons/keyline-icons/<name>` and, with `compiler: 'solid'`, gives the module a `.tsx` id (`dist/index.mjs`, `resolveId`, `case "solid"`). Its Solid compiler emits `export default (props = {}) => <svg …{...props}>…</svg>` (`dist/options-Wt75Xc7M.mjs:87-92`), so props spread onto the `<svg>`.
  - The Solid plugin transforms any id matching `/\.[mc]?[tj]sx$/i` unless `include` or `exclude` say otherwise (`@solidjs/vite-plugin/dist/esm/index.mjs:4265,4883`); the plugin is configured without either (`vite.config.ts:11-16`, `.storybook/vite.config.ts:13`), so the virtual module is compiled by the Solid plugin, not left as raw JSX.
  - Types: `unplugin-icons/types/solid.d.ts` declares `~icons/*` and `virtual:icons/*` as `(props: ComponentProps<'svg'>) => JSX.Element` from `solid-js`.
  - Names: every needed glyph exists in `@iconify-json/keyline-icons@1.2.27`, 24×24, stroke `currentColor`, width 2, round caps and joins: `chevron-down`, `chevron-up`, `chevron-left`, `chevron-right`, `chevrons-up-down` (the vertical chevron), `check`, `minus`, `plus`, `x` (close), `more-horizontal` (three filled dots). There is no `close`, `dots-horizontal`, or `chevron-vertical` name.
- **Open until built:** the compile and render proof under Solid 2.0, `pnpm build` bundling only the icons used, and the type check run in phase 2 after the install. If the module fails to compile and the fix would patch the library, phase 2 stops and reports.
- **Status**: fixed in the plan (D3 revised); proof recorded in phase 2.

## Decisions log

| Date       | Question                                                                  | Decision                                                         |
| ---------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 2026-12-02 | Does the wave order stand?                                                | Yes; no back edge, no component moves.                           |
| 2026-12-02 | Indeterminate mark, tooltip delays, inversion, first weekday, menu layers | Settled points 1 to 5 above; plan D8 to D12.                     |
| 2026-12-02 | Glyph source                                                              | Keyline Icons through `unplugin-icons` (owner), plan D3 revised. |

## Coverage and limitations

Audited: the dependency edges of the 34 marked components, against the two upstream sources and this tree. Not audited: component behaviour, accessibility, and security (nothing is built yet); the gates were not run for this report, since it changes no code. `pnpm knip`, `pnpm audit`, and the live check do not apply.

## Change log

- 2026-12-02T06:21:05+07:00: report written, status completed (plan-00002 phase 1).
