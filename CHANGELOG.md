# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.4.0] - 2026-12-30

Upgrades Solid, Kobalte, Storybook, the toolchain, fonts, icons, and pnpm, and drops the Kobalte workarounds those versions made unnecessary.

### Changed

- Solid moves to 2.0.6 and Kobalte to 2.2.0.
- Kobalte 2.2.0 fixes the defects the wrappers worked around, so those patches are gone: the OTP field and file field labelling, the slider thumb, the calendar header, the number field `rawValue`, the toast hotkey and role, the menu keyboard open and trigger tab order, and the combobox count announcement. Overlay, menu, select, combobox, and collapsible content now close with an animation that stops under reduced motion. The `unstable` tag leaves those stories, and the components page no longer marks them.
- A disabled file field keeps the drop-zone hint readable: the zone no longer fades to 40% opacity, and only the cursor and the dashed border show that it is off. The slider Invalid story now reads the thumb, which carries `aria-invalid`, because Kobalte 2.2.0 hides the native range input.
- Storybook moves to 11.1.2 and `storybook-solidjs-vite` to 11.0.3. `.storybook/storybook.lock` is committed.
- The toolchain moves to Vite 8.4.6, TypeScript 7.1.2, oxlint 1.100.0, oxfmt 0.85.0, knip 6.59.0, Playwright 1.66.1, `@types/node` 26.6.12, and `unplugin-icons` 24.0.1. The stale oxlint 1.96.0 and oxfmt 0.81.0 release-age pins leave `pnpm-workspace.yaml`.
- Allo moves to 1.2.5, JetBrains Mono to 6.0.1, and Keyline Icons to 1.2.33.
- pnpm moves to 12.31.0.

## [0.3.0] - 2026-12-02

Switches the sans font to Allo, rewrites the Storybook docs pages, and adds a viewport size and direction indicator to each story canvas.

### Added

- A viewport size and left-to-right or right-to-left indicator in the corner of each Storybook story canvas. The size names the breakpoint the layout uses (S, M, L, XL), and the button switches the document direction.

### Changed

- The Storybook docs pages are rewritten: the Introduction, Components, Styling, and Theming pages follow one structure, the components page lists every built component with a short description, and the docs body text is 15px.
- The Storybook sidebar groups are Core Components, Extra Components, and Foundations (Recipes and ThemeToggle), sorted alphabetically. Only Core Components starts expanded, and the addon panel starts closed.
- The sans font is Allo (`allo-font`) instead of Geom. Geom stays as a commented alternative in `src/styles/global/fonts.css.ts`.

## [0.2.0] - 2026-12-02

Marks the components that work around open Kobalte defects as unstable in Storybook.

### Added

- An `unstable` tag on the Storybook stories of Slider, Popover, Toast, DropdownMenu, ContextMenu, Combobox, Calendar, NumberField, OtpField, and FileField, whose behaviour or API will change when the Kobalte defects they work around are fixed. The sidebar's tag filter lists it, and the components page marks each of them.

## [0.1.0] - 2026-12-02

The first release: Solid 2.0 with Kobalte and Vanilla Extract, a design system and about 40 components modelled on Reshaped, and Storybook with tested stories.

### Added

- A design system on Vanilla Extract, based on Reshaped's structure: colour roles with light and dark values, 4px units, radius, stroke, fonts, title, label, and paragraph text styles, shadows, motion, viewports, and z-index.
- Light, dark, and system colour modes, chosen before first paint and kept in a cookie, with a toggle in the header.
- A Button on Kobalte with solid, outline, and ghost variants, five colour roles plus media and inherit, four sizes, icons, an icon-only form, loading, rounded, raised, and link forms.
- View, a layout component with token-based spacing, alignment, colour, and per-viewport values.
- Text, a component for text styles with weight, colour, alignment, line clamping, and balanced wrapping. View and Text take an `as` prop that types the element's own props.
- The Geom and JetBrains Mono fonts.
- The design system reference, a page in Storybook (`.storybook/stories/design-system.mdx`).
- Storybook for Button, View, Text, and the theme toggle, with a Theme toolbar for light, dark, and system mode and catalog pages for components, styling, and theming. Every story runs as a Vitest browser test and fails on an accessibility violation, a console error, or horizontal overflow on a phone. `pnpm storybook` and `pnpm storybook:build` run and build it.
- Icon, a component that sizes, colours, and labels a glyph, with [Keyline Icons](https://keylineicons.com) compiled to Solid components at build time by `unplugin-icons`.
- Shared recipes for form control boxes, field labels and messages, raised and overlay panels (with an inverted variant), and menu rows, shown in Storybook under Styles.
- Divider, Skeleton, Badge, Link, Image, Avatar, Card, Alert, Progress, and Resizable on their Kobalte primitives, with Reshaped's looks, tests, and Storybook stories.
- TextField (with a multiline text area), OtpField, and FileField on Kobalte, with label, description, and error message parts, glyphs, slots and affixes, and a drop zone with a list of chosen files. A field and a Button of one size are one height.
- Checkbox (with CheckboxGroup), RadioGroup, Switch, Slider, and ToggleButton on Kobalte, with Reshaped's looks: three sizes, label, description, and error message parts, indeterminate and invalid states, a range slider with value labels, and Button's looks with a pressed fill. Tests and Storybook stories cover the keyboard paths.
- Collapsible, Accordion, Tabs, Breadcrumbs, and Pagination on Kobalte, with Reshaped's looks: a height animation on opening that stops under reduced motion, four tab variants with a sliding indicator, collapsing breadcrumbs, and page buttons with ellipses. Tests and Storybook stories cover the arrow-key, Home, End, Space, and Enter paths.
- NumberField, ToggleGroup, and Calendar on Kobalte, with Reshaped's looks: a number input with stepper buttons that become minus and plus on a touch screen, joined toggle buttons in a row or a column, and a month grid that selects a date, several dates, or a range with the locale's first weekday. Tests and Storybook stories cover the arrow, Page, Home, and End keys. A Tabs list wider than its container now scrolls sideways inside itself.
- Popover, Tooltip, Dialog, Drawer, and Toast on Kobalte, with Reshaped's looks: a popover and a dialog that keep focus inside and give it back, a tooltip that opens on hover and focus and never on touch, a drawer that drags and slides out, and toasts at six places of the window with a swipe to dismiss. They open with an animation that stops under reduced motion and close at once, because Kobalte unmounts their content. Tests and Storybook stories cover focus, `Escape`, scroll lock, and the toast announcement.
- DropdownMenu, ContextMenu, Select, and Combobox on Kobalte, with Reshaped's looks: menus with icon, shortcut, critical, checkbox, and radio rows (a checked row is marked by its check alone, not a fill), groups, and sub-menus that the arrow keys, Home, End, and typeahead drive; a context menu at the pointer; a select that shows its chosen text, groups its options, and takes several; and a combobox that filters as you type and announces how many options match. Tests and Storybook stories cover the keyboard paths.
- Agent workflow: `AGENTS.md`, agent docs and skills in `.agents/`, and Claude Code settings and project agents in `.claude/`.

### Changed

- A Tabs list that scrolls sideways shows a thin scrollbar, so a mouse without a wheel can reach every tab.
- Popovers, menus, and tooltips use the overlay elevation in the design system's Elevation rule, as the shared surface recipe already did.
- Button's `icon` and `endIcon` take a glyph component (`icon={IconX}`), as every other component does, instead of a JSX element. The theme toggle uses Keyline's monitor, moon, and sun.
- A disabled field's description stays readable instead of taking the disabled colour.
- Each unit test starts on an empty page, so focus and the tab order carry no leftovers.
- Styles use Vanilla Extract instead of StyleX.
- `pnpm test` runs two Vitest projects, `unit` and `storybook`; the placeholder story files are gone.
- The demo pages are rebuilt on View, Text, and Button, with their styles in one file that is easy to delete.
- The colour tokens take Reshaped's default (Slate) values in both modes, converted to hex; a few neutral tokens are translucent. The brand colour is Slate's blue.

[Unreleased]: https://github.com/riipandi/vite-solid-template/compare/v0.4.0...HEAD
[0.4.0]: https://github.com/riipandi/vite-solid-template/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/riipandi/vite-solid-template/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/riipandi/vite-solid-template/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/riipandi/vite-solid-template/releases/tag/v0.1.0
