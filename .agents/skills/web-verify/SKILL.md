---
name: web-verify
description: >-
  Run the web quality gates (pnpm typecheck, pnpm check, pnpm test, pnpm build) and fix failures, confirm Solid 2.0
  reactivity diagnostics are clean, check what renders live in the browser in light and dark mode, then review the
  changed code for reactivity traps, leaks, accessibility gaps, and styling drift, applying low-risk fixes. Use when
  the user asks to verify a change, prep work for merge or release, or before any change claims it is done. Verify
  fixes against the installed docs and skills, not memory.
metadata:
  short-description: 'Typecheck, lint, test, build, diagnostics, live check'
---

# Web Verify and Harden

Run the quality gates, fix what fails, prove the change works in the real app, then do a focused safety and quality pass on the code the change touched. The contracts in `.agents/docs/solid.md`, `.agents/docs/styling.md`, and `.agents/docs/rules.md` win over anything here, and `AGENTS.md` is the authority on Solid 2.0.

## Sources of truth

- The installed packages first: `node_modules/solid-js/CHEATSHEET.md` (also the `solid-2.0-cheatsheet` skill), `.agents/skills/reactivity-diagnostics/SKILL.md`, and the typings of `@kobalte/core`, `@vanilla-extract/css`, and `@solidjs/router` at the version in `pnpm-lock.yaml`.
- Then https://v2.solidjs.com (`/llms.txt` for agents) for Solid 2.0, the Kobalte docs, and the Vanilla Extract docs. Use whatever fetch or search tool the runtime provides; if none is available, say which claims rest on memory.
- When documentation conflicts with memory or with existing code, documentation wins; for Solid and Kobalte, the installed source wins over the web. Solid 1.x examples found online do not apply. Note the source in the summary.

## Phase 1 - Quality gates

Run these from the repository root, in this order (`package.json` scripts):

1. `pnpm typecheck` (`tsc -b --noEmit`)
2. `pnpm check` (`oxfmt --check && oxlint`)
3. `pnpm test` (Vitest browser mode, Chromium through Playwright; the first run may need `pnpm exec playwright install chromium`, so ask before installing)
4. `pnpm build` (`tsc -b` first, then `vite build`; read the chunk sizes it prints)

Add when relevant: `pnpm e2e` when a user flow changed and a Playwright suite exists (none exists yet; the e2e scripts are in place but there is no config or `e2e/` folder), and `pnpm knip` when exports, files, or dependencies changed (it reports and does not fail the run, so read it). If a gate has no command, say so and skip it: never invent a replacement, and do not install a tool unasked.

Fixing rules:

1. **Type check or build fails**: find the root cause (type error, wrong prop, API change). For a library API change, read the installed typings or docs before editing. Do not widen a type to `any` or add `@ts-expect-error` to pass.
2. **Lint fails**: fix the code. Disable a rule on one line only when the rule is genuinely wrong for this case, with a one-line comment saying why. Never switch a rule off in config to get green.
3. **Test fails**: fix the bug, not the assertion. In tests, `flush()` before asserting, because reads lag writes.
4. **Format drift**: run `pnpm format`, then re-check with `pnpm check`. `pnpm lint` applies oxlint fixes (`oxlint --fix`); review its diff.

## Phase 2 - Solid reactivity diagnostics

Dev builds report coded diagnostics (`[STRICT_READ_UNTRACKED]`, `[REACTIVE_WRITE_IN_OWNED_SCOPE]`, `[LOADING_ON_OUTSIDE_HOLD]`, `[HOT_SCOPE_*]`, and others). `vite.config.ts` enables them (`diagnostics: true` on the Solid plugin). The gate is: none fire.

1. **In tests**: a component test wraps a representative scenario in `captureArtifact` and calls `expectNoDiagnostics(artifact)`, with `expectRerunBudget(artifact, n)` where re-runs matter. `src/components/Counter.test.tsx` is the pattern. A new or changed component gets the same test; `flush()` inside the scenario before asserting.
2. **In the live app**: the browser console shows no `[CODE]` line while the changed flow is exercised (Phase 3).
3. **Repair**: look the code up in `.agents/skills/reactivity-diagnostics/SKILL.md`, which has one section per code, and fix the cause. Never suppress a code and never use `untrack` to silence `STRICT_READ_UNTRACKED`: the value goes stale. Move the read instead.
4. **Evidence loops**: for "why did this re-run" or cost questions, use `.agents/skills/agent-loops/SKILL.md` (`captureArtifact`, and the dev server's `POST /__solid/diagnostics` probes when enabled).

## Phase 3 - Live check

A change to what renders (components, styles, tokens, routes, theme, layout) needs a live check; the unit suite never sees real layout, focus, or both color modes.

1. Start the app with the `run` skill (`pnpm dev`, port 3000) and open the changed route or component demo.
2. Exercise the change: click, type, tab through it, press Escape on overlays, resize to a narrow width (about 390 px) and a wide one.
3. Read the console: no errors, no unhandled rejections, no `[CODE]` diagnostics, no hydration or font warnings.
4. **Light and dark mode.** The mode is `data-theme` on `<html>` (set by the theme script before first paint; `ThemeToggle` switches it). Check the change in both, and for `system` mode when the theme code changed. Look for hardcoded colors that do not flip, low contrast, and borders or shadows that vanish in dark.
5. Keyboard and accessibility: focus is visible and returns to the trigger after an overlay closes; every control has an accessible name; Kobalte data attributes (`data-disabled`, `data-checked`, `data-expanded`, and so on) drive the state styles.
6. Report what was checked, which modes and widths, and attach or describe a screenshot when it helps. If no browser is available, say the live check was not done; never claim it.

A change with no visible effect (a type-only edit, a docs edit, a test) records the live check as n/a with the reason.

## Phase 4 - Deep analysis

Scope: files changed in Phase 1 plus their direct callers and callees.

1. **Solid 2.0 traps**: destructured props; `createEffect` with one function; `createStore` writes by path instead of through the draft; imports from `solid-js/store` or `solid-js/web`; 1.x names (`createResource`, `Suspense`, `ErrorBoundary`, `onMount`, `mergeProps`, `splitProps`, `classList`, `Index`, `batch`); writes inside a memo, effect compute, or component body; reactive reads at the top of a component body; `onClick={cond() ? a : b}`. A single hit is a defect.
2. **Resource leaks**: listeners on `window` or `document`, timers, observers, and `matchMedia` subscriptions without cleanup (`onSettled` returns the cleanup); object URLs not revoked; stores that grow without bound.
3. **Async races**: a fetch or async memo whose stale result can land after the input changed; a mutation outside `action(...)`; an `until(...)` without a `timeout`.
4. **Styling contract**: styles live in `.css.ts` files through Vanilla Extract, with colors, spacing, radii, and type from the tokens and recipes (`src/styles/`), not raw hex or pixel literals; no inline `style` for what a recipe or `assignInlineVars` covers; state styled from Kobalte data attributes.
5. **Accessibility**: labels and `aria-*` wiring on form controls, headings order, focus order, `prefers-reduced-motion` respected for new animation.
6. **Untrusted content**: `innerHTML`, unvalidated `href` or `navigate` targets, secrets in `VITE_` values. Fix locally when the fix is small; otherwise report it for a security review (`deep-audit`).

Apply a fix only when it is local and low-risk, with one line of reasoning. Report instead of fixing anything that changes behavior, a component's public props, a route path, or a design token. A behavior change is a decision: check `architecture.md` first.

## Phase 5 - Performance pass

Same scope. Look for wide reactive reads that over-subscribe (`expectRerunBudget`), `HOT_SCOPE_*` diagnostics, a long list rendered whole, a heavy dependency imported for one function, an oversized chunk in the `pnpm build` output, images without dimensions, and layout reads inside loops. Do not claim a speedup without a measurement (build sizes, a profile, or a before/after re-run count); otherwise list it as an opportunity.

## Phase 6 - Close out

1. Re-run every gate from Phase 1; all must pass. Re-run the live check if code changed after it.
2. Summarize, in the user's language:
   - **Files changed**, each with its reason.
   - **Issues found** by category (reactivity, leak, race, styling, a11y, security, perf), with `file:line`.
   - **Fixes applied**, one line each, with the documentation consulted.
   - **Diagnostics**: clean, or the codes and where.
   - **Live check**: route, modes, widths, or n/a with the reason.
   - **Not fixed**: risky or design-level findings and why.
   - **Gates skipped** and why.

## Rules

- Stay in scope: Phase 1 files plus direct neighbors. Anything else is a recommendation.
- Test data and demo content use Dan Brown and Harry Potter names (Robert Langdon, Hermione Granger), never John Doe, foo, or lorem.
- Do not add dependencies or install tools or browsers unless the user approves.
- Do not commit or push unless asked.
