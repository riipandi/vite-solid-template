---
status: done
created: 2026-12-02T06:05:00+07:00
updated: 2026-12-02T06:14:39+07:00
phases:
  - id: 1
    title: Dependencies and the Vitest project split
    status: committed (19f2261)
    note: '`.storybook/main.ts` landed here: `storybookTest()` loads the Storybook config when Vitest reads `vite.config.ts`, so `--project unit` fails without it. `remark-gfm` needs no `minimumReleaseAgeExclude` entry (4.0.1 is old enough).'
  - id: 2
    title: Storybook config, theme toolbar, and gates
    status: committed (e33bb8c)
    note: '`addon-mcp` starts with the Solid framework (dev server ready on 6006). `docs-container.ts` replaces `docs-container.tsx`: a React container cannot be written without a React dependency, so it calls `DocsContainer` as a function. `--no-open` was removed in Storybook 11 (opening is opt-in), so the script drops it. The sidebar order is `storySorts` in `main.ts`, not a `preview` parameter: Storybook 11 reads it from the main config.'
  - id: 3
    title: Stories for the built components and the catalog pages
    status: committed (8b60d07)
    note: "The 54 placeholder stories were removed with `git rm` on the owner's go-ahead (the tree had 55 files, one of them Button's). Button has 18 stories, View 7, Text 11, ThemeToggle 2. The ThemeToggle story supplies a local `ThemeContext` instead of `ThemeProvider`, so the cookie is never written."
  - id: 4
    title: Docs sync, ledger close, handover
    status: committed (the commit that archives this plan)
    note: 'The handover is `handover-00001-storybook-setup.md`; `plan-00002-reshaped-parity-components.md` is unblocked.'
  - id: 5
    title: Final validation
    status: done
    note: "Green on 2026-12-02: `pnpm typecheck` 0 errors; `pnpm check` clean; `pnpm test --project unit` 16 of 16; `pnpm test --project storybook` 38 of 38 with a11y at `error` and no `[CODE]` diagnostic; `pnpm build` builds and `dist/client` holds no Storybook chunk; `pnpm storybook:build` emits `dist/storybook/iframe.html`. Live check in `pnpm storybook` in light, dark, and system: the toolbar flips `<html data-theme>`, the docs pages and Storybook's chrome follow, and no `theme-preference` cookie is written."
---

## Set up Storybook: Solid 2.0 stories for every built component, run as Vitest browser tests

### Objective

The parity work (`plan-00002-reshaped-parity-components.md`) needs one place to see every component in light and dark mode and a gate that runs each story in Chromium. This plan adds Storybook 11 with the Solid 2.0 framework, modelled on the owner's reference config (a React + StyleX Storybook with docs, a11y, Vitest, and MCP addons, a theme toolbar, and console-error, viewport, and overflow gates), rewritten for Solid and Vanilla Extract. It ends with stories for Button, View, Text, and the theme toggle; it builds no new component.

### Current state (verified in the tree, 2026-12-02)

- **No Storybook**: `package.json` has no `storybook` dependency or script; no `.storybook/` directory.
- **55 placeholder stories**: `find src -name "*.stories.tsx" | wc -l` is 55; none is over 20 bytes (each is `export default {}`). A Storybook run that includes them times out in the iframe (researcher scratch run, 2026-12-02).
- **One Vite config does both app and tests**: `vite.config.ts:7-37` holds the app plugins (`solid({ start: true })`, `fileRoutes`) and the `test.browser` block (Chromium via `playwright()`); there are no Vitest `projects`, yet `package.json` `test:coverage` passes `--project unit`, a project that does not exist.
- **The app plugins break a Storybook build**: inheriting `vite.config.ts` lets `solid({ start: true })` and `fileRoutes` take over the entry, so `storybook build` emits no `iframe.html` (researcher scratch run).
- **Theme**: the provider writes the `theme-preference` cookie and `data-theme`/`data-theme-mode` on `<html>` (`src/components/theme/theme-provider.tsx:22-32`); it has no forced-theme prop.
- **Release-age policy**: `pnpm-workspace.yaml:14-16` excludes only the Solid family and oxlint bindings from `minimumReleaseAge`; Storybook 11.0.0 was published 2026-12-01.
- **Versions**: `typescript ^7.0.2`, `vite ^8.4.0`, `vitest ^5.1.2` (`package.json:70-72`).

### Decisions

- **D1 (2026-12-02): Storybook 11.0.0 with `storybook-solidjs-vite@11.0.0-next-20261201212654`, pinned exact.** It renders Solid 2.0 through `@solidjs/web` and injects no Solid plugin; a Vanilla Extract Button story built and passed its `play` under `addon-vitest` in a scratch copy. The cost: a prerelease framework build, an unmet `typescript <7` peer from `@volar/typescript`, and a `minimumReleaseAgeExclude` entry for the Storybook packages. Rejected: Storybook 10 with stable `storybook-solidjs-vite@10.7.4`, its preset adds `vite-plugin-solid` beside `@solidjs/vite-plugin` (two Solid compilers) because it looks for a plugin named exactly `solid`. Rejected: an `@storybook/html` renderer with a hand-written Solid mount, a framework the template would own.
- **D2 (2026-12-02): addons `docs`, `a11y`, `vitest`, and `mcp`, plus `remark-gfm` for MDX tables**, as in the reference. The cost: six dev dependencies (below). `addon-mcp` is unverified against Solid; phase 2 drops it if the dev server fails with it.
- **D3 (2026-12-02): a separate `.storybook/vite.config.ts`** with only `vanillaExtractPlugin`, `solid({ ssr: false, extensions, diagnostics: true })`, and `resolve.tsconfigPaths`, named by `framework.options.builder.viteConfigPath`. Rejected: `viteFinal` stripping plugins from the inherited config, it depends on plugin names that change between releases.
- **D4 (2026-12-02): Vitest `projects` `unit` and `storybook`.** `unit` is today's test block; `storybook` runs `storybookTest()` with the D3 plugins. `pnpm test` runs both; `test:coverage --project unit` becomes valid. The cost: `vite.config.ts` changes shape.
- **D5 (2026-12-02): the theme toolbar sets `data-theme` and `data-theme-mode` on `<html>` directly**, with a Solid signal in the decorator; it never writes the cookie, so Storybook cannot change the app's saved mode. Rejected: wrapping stories in `ThemeProvider`, it writes the cookie and has no forced mode.
- **D6 (2026-12-02): CSF 4** (`defineMain`, `definePreview`, `preview.meta()`), because a CSF 3 preview object fails on Storybook 11 with `MissingRenderToCanvasError` (scratch run).
- **D7 (2026-12-02): the 55 placeholder stories are deleted**; a component's story lands with the component, in the same phase. Rejected: excluding them by glob, dead files the next agent would mistake for work.
- **D8 (2026-12-02): Storybook replaces the planned `/components` showcase route** as the live-check surface; the demo routes stay as they are.
- **D9 (2026-12-02, owner request during phase 4): the design system reference lives in Storybook.** `docs/design-system.md` moved to `.storybook/stories/design-system.mdx` with `git mv`, gained a `<Meta title='Design System' />` header, and sits after Styling in the sidebar order; the `docs/` directory is gone because it held nothing else. `styling.mdx` links to the page instead of repeating its tables. Rejected: keeping both copies, they would drift.

New dev dependencies (owner approval required, `rules.md` "Dependencies"):

| Package                   | Version                            | Licence |
| ------------------------- | ---------------------------------- | ------- |
| `storybook`               | 11.0.0                             | MIT     |
| `storybook-solidjs-vite`  | 11.0.0-next-20261201212654 (exact) | MIT     |
| `@storybook/addon-docs`   | 11.0.0                             | MIT     |
| `@storybook/addon-a11y`   | 11.0.0                             | MIT     |
| `@storybook/addon-vitest` | 11.0.0                             | MIT     |
| `@storybook/addon-mcp`    | 11.0.0                             | MIT     |
| `remark-gfm`              | latest 4.x                         | MIT     |

### Shape and enforcement points

| What                  | Where                                   | The record                                                                |
| --------------------- | --------------------------------------- | ------------------------------------------------------------------------- |
| Commands              | `shape.md`, "Commands"                  | `pnpm storybook`, `pnpm storybook:build`; `pnpm test` runs both projects. |
| Layout                | `shape.md`, layout                      | `.storybook/` and `<name>.stories.tsx` beside each component.             |
| Story rules           | `rules.md` or `styling.md`, new section | CSF 4, one `Playground` with controls, gates and their opt-outs.          |
| Approved dependencies | `rules.md`, "Approved"                  | The seven packages, with the date.                                        |
| Reasoning             | `architecture.md`, new record           | D1, D3, D5.                                                               |
| Validation            | `AGENTS.md`, "Validation"               | The live check runs in Storybook in light and dark mode.                  |
| Human docs            | `README.md`, `CONTRIBUTING.md`          | Scripts table, project structure, how to add a story.                     |

### Execution rules

- **Atomic commit per phase**, authorized by the owner's per-phase go-ahead; the phase heading names the message.
- **Execution waits for "continue with phase N".** After the last phase the agent recommends the closing commit.
- **Branch**: `solid-v2` unless the owner names another.
- **Dependencies**: only the table above, once the owner approves it; any other package stops the phase.
- **Deletions** (D7) run only with the owner's consent in the turn; if `rm` is denied, the agent gives the owner the exact `! rm …` command and waits.
- **Per-phase validation runs before each phase's commit.**

### Phases

1. **Dependencies and the Vitest project split**: install the table's packages; add them to `minimumReleaseAgeExclude` in `pnpm-workspace.yaml` with a comment saying why; split `vite.config.ts` `test` into `projects` `unit` and `storybook` (D4); add `.storybook/vite.config.ts` (D3). Validation: `pnpm install --frozen-lockfile` clean; `pnpm test --project unit` green with today's 16 tests; `pnpm typecheck` 0 errors. _Commit: `chore(storybook): add Storybook 11 with the Solid framework and split Vitest projects`._
2. **Storybook config, theme toolbar, and gates**: `.storybook/main.ts` (D1, D2, D3, D6; `core` telemetry off; `componentsManifest` off for builds), `preview.tsx` (imports `global.css.ts`; theme toolbar global; viewports phone 390, desktop 1200, short 390×320; the `console.error`, viewport, and overflow gates; `asyncUtilTimeout` 10 s; autoplay off in the UI), `decorator.tsx` (D5), `docs-container.tsx` (docs pages follow the toolbar mode), `manager.ts`, `theme-global.ts`, `tsconfig.json`; `package.json` scripts `storybook` (`storybook dev -p 6006 --no-open`) and `storybook:build` (`storybook build -o dist/storybook`); `.gitignore` the build output. Validation: `pnpm storybook:build` emits `dist/storybook/iframe.html`; `pnpm storybook` serves on 6006 and the toolbar flips `<html data-theme>`; `document.cookie` has no `theme-preference` written by Storybook. _Commit: `feat(storybook): configure preview, theme toolbar, and story gates`._
3. **Stories and catalog pages**: owner runs the D7 deletion; `button.stories.tsx` (Playground plus one story per variant, colour, size, loading, icon-only, link, with a `play` that tabs to the button and checks the focus ring), `view.stories.tsx`, `text.stories.tsx`, `theme-toggle.stories.tsx`; `.storybook/stories/{introduction,components,styling,theming}.mdx` written from `docs/design-system.md` and `DESIGN.md` without copying their tables. Validation: `find src -name "*.stories.tsx" -size -20c | wc -l` is 0; `pnpm test --project storybook` green with a11y at `error`; both modes checked by eye in `pnpm storybook`. _Commit: `feat(storybook): add stories for Button, View, Text, and the theme toggle`._
4. **Docs sync, ledger close, handover**: the rows in "Shape and enforcement points"; `CHANGELOG.md` "Unreleased"; this plan to `done` and `archive/`; index rows; a handover. Validation: every command the docs name runs; index statuses match the status lines. _Commit: `docs: record the Storybook setup and close plan-00001`._
5. **Final validation**: the matrix. _Commit: none if green._

### Test matrix

| What        | How                                                     | Green                                                  |
| ----------- | ------------------------------------------------------- | ------------------------------------------------------ |
| Types       | `pnpm typecheck`                                        | 0 errors                                               |
| Format/lint | `pnpm check`                                            | No drift, 0 findings                                   |
| Unit        | `pnpm test --project unit`                              | The existing 16 tests                                  |
| Stories     | `pnpm test --project storybook`                         | Every story renders, plays, and passes a11y at `error` |
| Diagnostics | no `[CODE]` in the console of either project            | None fired                                             |
| App build   | `pnpm build`                                            | Builds; `dist/client` has no Storybook chunk           |
| Story build | `pnpm storybook:build`                                  | `dist/storybook/iframe.html` exists                    |
| Live check  | `pnpm storybook`, each story in light, dark, and system | Tokens switch with the toolbar; no horizontal overflow |
| E2E         | n/a: no user flow changes                               | n/a                                                    |

### Explicitly out of scope

- **New components**: `plan-00002-reshaped-parity-components.md`.
- **Visual regression snapshots**: no baseline service; opens with an owner request.
- **Publishing the static Storybook**: no host chosen.
- **Removing the Solid `minimumReleaseAgeExclude` entries**: tied to Solid 2.0 stable, per the comment in `pnpm-workspace.yaml:4-12`.
