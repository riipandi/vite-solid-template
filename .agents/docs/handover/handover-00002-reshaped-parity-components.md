---
status: done
created: 2026-12-02T13:59:41+07:00
plan: plan-00002-reshaped-parity-components
wave: none
---

# Handover: Reshaped parity components all built, plan-00002 closed

## What this session did

Plan-00002 ran in full on `solid-v2`: 34 Kobalte placeholders became tested, token-only components with Storybook stories, built in dependency order (`audit/audit-00001-component-dependencies.md`), plus `Icon` and four shared recipes (`control`, `field`, `surface`, `menuItem`). The decisions are D1 to D56 in `archive/plan-00002-reshaped-parity-components.md`; the architecture records are in `architecture.md` ("Shared recipes", "Wave-1 components", "Text inputs", "Composites", "Overlays", "Menus and pickers"). The last phases added the menus and pickers (D50 to D55) and a closing fix: a checked checkbox or radio menu row keeps no fill, its indicator shows the state (D56).

Ledger moves: `plan-00002-reshaped-parity-components.md` is `done` and moved to `archive/`; roadmap RI-1 is `landed` (RI-2 and RI-3 stay parked, with Icon removed from RI-2 and RI-3 updated for D41); `handover-00001-storybook-setup.md` moved to `archive/` as this one landed; issues 00001 to 00006 stay open (Kobalte defects, each with an open item); `plans/` keeps a `.gitkeep` while it is empty.

## Commits (this slice)

- `feat(components): add dropdown-menu, context-menu, select, and combobox` (`cde3f24`): phase 9. Its deletion of the placeholder `context-menu.css.ts` landed in `ede7b86` instead (a coordinator commit swept it in).
- `docs: record the Reshaped parity components and close plan-00002`: phase 10, the commit that carries this handover; it also carries D56's code (the `menuItem` recipe, its test, and the recipe story), the docs sync, and one fix found by the docs check: `src/components/core/switch/index.ts` still read `export default {}` (phase 5 left it), so `Switch` was not exported from its folder; it now exports `Switch`, `SwitchProps`, and `SwitchSize`.
- Phase 11 made no commit: the matrix was green (counts below).

Earlier phases: `f274bb6` (1), `caf1e70` (2), `da50628` (3), `15e1211` (4), `c1b5c6d` (5), `8583858` (6), `50aa2a8` (7), `c8c7f26` (8).

## Final validation (phase 11)

Run over the tree with the phase 10 changes in place:

- `pnpm typecheck`: 0 errors. `pnpm check`: no format drift, 0 lint findings.
- `pnpm test`: 588 tests in 83 files, all passing; the `unit` project has 259 tests in 41 files and the `storybook` project 329 stories in 42 files (axe at `error`, the console gate, and the phone-width overflow gate included).
- `pnpm build`: builds. `pnpm storybook:build`: builds, and `dist/storybook/iframe.html` exists.
- Smoke of the static Storybook build, served from `dist/storybook` and driven in Chromium at 390px: all 329 stories loaded in light and dark (658 loads) with the theme global applied, no `console.error`, no Solid `[CODE]` warning, no page error, and no horizontal overflow.
- Smoke of `pnpm dev`: the home page in light and dark, at 1280px and 390px, showed the right `data-theme` and background, no console error or warning, and no overflow. The very first load after a cold start printed one `504 Outdated Optimize Dep` burst while Vite re-optimised its dependencies; a second start was clean.
- The servers started for the smoke were stopped. A Storybook dev server on port 6006 (started 06:44, not by this run) is still running.

## What stayed open / the trap

Open:

- Issues 00005 (overlays) and 00006 (menus and pickers) are not filed upstream; the owner decides. Issues 00001 to 00004 are filed (kobaltedev/kobalte #807 to #816); each keeps an open item until Kobalte releases a fix.
- RI-2 (components without a Kobalte primitive) and RI-3 (Tabs scroll controls) are parked until the owner opens them.
- Select's chosen option still takes the grey selected fill, and several chosen options in a multiple Select all carry it; D56 covered checkbox and radio rows only.
- Kobalte folders without a Reshaped counterpart (alert-dialog, colour fields, date-field, date-picker, hover-card, menubar, meter, navigation-menu, rating, search, segmented-control, separator, statistic, steps, time-field) keep their placeholders (`export default {}`).
- No licence file exists; the owner decides.

Trap: Kobalte mounts popover, dialog, tooltip, toast, collapsible, and menu content through a presence call that unmounts it a frame after the close, so only the opening animates (D31, D45). Do not add a close keyframe or `forceMount`; the Drawer is the one part that slides out. A second trap: a menu row's `role` in a story must be one a `role="menu"` may hold (`menuitem`, `menuitemcheckbox`, `menuitemradio`); `role="option"` fails axe's `aria-required-children`.
