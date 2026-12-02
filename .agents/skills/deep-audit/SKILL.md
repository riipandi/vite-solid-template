---
name: deep-audit
description: >
  Deeply review and test code for correctness, reactivity bugs, races, leaks, defects, security
  issues, performance problems, accessibility gaps, and stale or unnecessary code in a Solid 2.0 web app.
  Use for audits, code or security reviews, hardening, pre-release checks, bug hunting,
  optimization, or cleanup, even when phrased indirectly or in another language.
  An optional feature name narrows the scope; otherwise, audit the whole system.
metadata:
  argument-hint: '[feature-name]'
---

# Deep Audit

An evidence-based, end-to-end audit: find real problems (not a generic list of suggestions), verify them with tests or code traces, then clean up the codebase after the user approves scope and key decisions.

The method is stack-agnostic; the tools are not. This repository is a Vite 8 + Solid 2.0 web app (TypeScript, pnpm) styled with Vanilla Extract on a Reshaped-based design system, with UI built on Kobalte. Use the `pnpm` scripts, Vitest (browser mode), Playwright, and oxlint; the examples in the reference files are illustrative only.

## Input

**Optional argument: feature name** (e.g. `dialog`, `theme`, `users-route`, `text-field`). Take it from the skill argument, the text after the skill name, or `$ARGUMENTS` if the runtime provides it.

- **Feature name given**: audit that feature and every flow touching it (entry points, routes, reactive state, async data, event handling, styling, accessibility). Follow dependencies; do not stop at one module.
- **No argument**: audit the whole system. Start with the feature inventory (Phase 1), then ask the user to pick priorities if the system is large.
- **Name matches nothing in the code**: do not guess. Offer the closest candidates as choices.

Project facts that are not findings: decisions recorded in `.agents/docs/architecture.md`, and design-system decisions in `.agents/docs/styling.md` and `.storybook/stories/design-system.mdx`. Read `.agents/docs/solid.md` (the Solid 2.0 contracts) and `.agents/docs/rules.md` before judging code against them. The Solid 2.0 rules in `AGENTS.md` and the diagnostics codes in `.agents/skills/reactivity-diagnostics/SKILL.md` are the authority on reactivity.

## Language rules

- **Skill-internal content, and the report file saved under `.agents/docs/audit/`**: English (including frontmatter keys and values).
- **Everything said in chat** (summaries, findings overview, questions, progress notes): the language the user is currently writing in. If the user switches language, follow.
- Technical identifiers, code, file paths, and tool output stay as-is regardless of language.

## Working principles

1. **Evidence before claims.** Every finding needs a location (`file:line`), a concrete failure scenario, and ideally a test, repro, or measurement. Findings without evidence are labeled "hypothesis", not "defect". Reports full of false positives destroy trust.
2. **Read before changing.** Phases 0-4 are read-only on production code (adding tests is fine). Code changes start only after the user approves the plan in Phase 6.
3. **Verify before deleting.** "Unused" code is often reached via a route registry, a generated file, a string key, or an external consumer. Delete only with evidence.
4. **Ask when unsure; never assume.** See the confirmation protocol below.
5. **Prioritize by impact.** Rank by severity x likelihood x blast radius, not by discovery order.
6. **Stay in scope.** Out-of-scope issues go into the recommendations list; do not fix them on the side.

## Confirmation protocol

Stop and ask when you hit: ambiguous scope, system design or architecture decisions, trade-offs that change behavior (a component's public props, a route path, a persisted cookie or storage format, a design token), deletions with inconclusive evidence, or changes touching high-risk areas (anything that renders untrusted content, handles credentials, or changes the theme or routing bootstrap).

Question format: concrete options, exactly one marked `recommended`, and a final free-input option. Use an interactive question tool when the runtime has one. Additionally:

- One decision per question; at most 3 questions per turn. Batch small matters instead of interrupting repeatedly.
- Do not ask what can be answered by reading the code or repo.
- Write the questions in the user's current chat language.

## Workflow

### Phase 0 - Scope and context

Determine scope from the argument. Skim `README.md`, `.agents/docs/`, `.storybook/stories/`, the layout (`src/components/core`, `src/components/extra`, `src/routes`, `src/styles`), `package.json`, `pnpm-lock.yaml`, `vite.config.ts`, `tsconfig.json`, and CI config if any. Summarize in 3-5 lines: stack, architecture, audited feature(s), assumptions. If a scope decision matters (whole system vs part, whether e2e may run), ask now.

### Phase 1 - Feature and flow inventory

Map entry points (routes, event handlers, effects, actions), data flow (props, signals, stores, async memos), shared state (context providers, stores, cookies, `localStorage`), trust boundaries (URL params, form input, file input, cookies, API responses, `import.meta.env`), and what the app reads from or writes to the browser (storage, cookies, history, clipboard). Output a list of flows to audit, e.g. "open Dialog -> focus trap -> Escape -> focus returns to trigger". For whole-system audits, show the list and ask the user to prioritize if it is too large. Then create the report file with `status: draft` (see Phase 5) and record the flow inventory in it.

### Phase 2 - Automated baseline

Run what already exists before analyzing by hand: `pnpm typecheck`, `pnpm check` (oxfmt and oxlint), `pnpm test` (Vitest browser mode, Chromium via Playwright), `pnpm build`, `pnpm knip` (unused files, exports, dependencies; it does not fail the run, so read its report), and `pnpm audit` for known advisories. Run `pnpm e2e` only when a Playwright config and suite exist and the browsers are installed (`pnpm e2e-install` installs them; ask before running it). Add a secret scan when such a tool is installed. Open the app (`run` skill) and read the console: any `[CODE]` Solid diagnostic is a finding. Record results and flaky tests. If something cannot be run, record it as a limitation; never skip it silently.

### Phase 3 - Deep audit by dimension

Walk each flow through the dimensions below. Read only the reference files that are relevant.

| Dimension                    | Focus                                                                                                       | Reference                             |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Correctness                  | Solid 2.0 reactivity rules, behavior matches the decisions, edge cases, error paths, accessibility, theming | `references/correctness.md`           |
| Concurrency and resources    | Stale async results, effect and listener cleanup, leaked timers and observers, unbounded stores             | `references/concurrency-resources.md` |
| Security                     | XSS sinks, unsafe URLs, secrets in the bundle, browser storage, dependencies, supply chain                  | `references/security-owasp.md`        |
| Performance                  | Reactive re-runs, bundle size, rendering cost, fonts and images, needless complexity                        | `references/performance.md`           |
| Code hygiene                 | Dead code, Solid 1.x leftovers, shims, duplication, stale config, tests, and docs                           | `references/cleanup.md`               |
| Operability and test quality | Error boundaries, console output, configuration, test quality and gaps                                      | `references/operability-tests.md`     |

For each finding record: location, description, failure or exploit scenario, impact, severity, confidence, proposed fix.

### Phase 4 - Verification through testing

Turn important findings into proof:

- Write a test that **fails** because of the bug (regression test), next to the code as `*.test.tsx` (the pattern in `src/components/Counter.test.tsx`), or a repro in the browser for layout, focus, and theme problems.
- Reactivity: wrap the scenario in `captureArtifact` and assert `expectNoDiagnostics` and `expectRerunBudget` from `@solidjs/diagnostics`. Call `flush()` before asserting, because reads lag writes.
- Leaks: mount and unmount a component in a loop and compare listener, timer, and DOM node counts before and after (the browser's performance tools or a counting spy).
- Performance: measure first (the build's chunk sizes, the browser profiler, the diagnostics `costs`). Never claim "faster" without before/after numbers.
- Add tests for critical flows that lack coverage, including failure paths. New tests follow the repo's conventions: Vitest browser mode, `@solidjs/testing-library`, real Kobalte components (no mocking of the library). Test data uses Dan Brown and Harry Potter names, never John Doe, foo, or lorem.
  Findings that cannot be reproduced may still be reported, labeled "unverified".

### Phase 5 - Report

Write the report using `references/report-template.md`. It starts with YAML frontmatter (status, timestamps, scope, counts, and other metadata) followed by: executive summary, findings table sorted by severity, per-finding details, cleanup candidates (with evidence), optimization opportunities (with numbers where available), unaudited areas, and open questions.

**Output location and naming**

- Save the report to `.agents/docs/audit/audit-<nnnnn>-<topic>.md` relative to the repository root. `<nnnnn>` is the next five-digit number: the highest existing `audit-` number across `.agents/docs/audit/` and `.agents/docs/archive/`, plus one, never reused. `<topic>` is the audited scope in lowercase kebab-case (`dialog`, `whole-system`). Read `created_at` from the system clock (`date -Iseconds`), never guess it.
- Create the file early (end of Phase 1) with `status: draft` and fill it in as phases complete, so progress survives an interrupted session.
- If a report for the same scope already exists and the user is continuing it, update that file (keep `created_at`, refresh `updated_at`) instead of creating a new one. If unsure whether to continue or start fresh, ask. Never overwrite another report.
- Do not commit the report unless asked.
- A completed report moves unchanged to `.agents/docs/archive/` and its `index.md` row moves with it (`agent-docs`).
- Keep frontmatter and body consistent: counts, `status`, and `updated_at` must be updated on every edit.

**Language**

- The report file is always **English**.
- In chat, give the summary in the user's language: the top findings, the file path, and the decisions needed. If the report is short, it may be shown in full in chat in the user's language.

### Phase 6 - Decisions and fixes

1. Present an ordered fix plan (critical to low), grouped into independently shippable changes. For every decision that needs the user's choice, use the confirmation protocol.
2. After approval, work in small steps. After each step run the related tests; run the full gate at the end (`web-verify` skill: `pnpm typecheck`, `pnpm check`, `pnpm test`, `pnpm build`). Use one logical change per commit (do not commit or push unless asked).
3. Keep cleanup in batches separate from bug fixes so they are easy to review and revert.
4. Keep the report file current as work proceeds: set `status` (`approved` once the plan is accepted, `in_progress` while fixing, `completed` when done), update each finding's `status`, refresh the counts and `updated_at`, and fill `completed_at` at the end.
5. Finish with a summary: what was fixed, what was deferred and why, test results before vs after, remaining risks.

## Safety rules

- Do not run exploits or penetration tests against systems the user does not own. Verify vulnerabilities only with local fixtures and the local dev server.
- Never run a destructive command (delete, overwrite, `pnpm cleanup`) against the user's files to prove a finding.
- Never leak discovered secrets: report location and type only, mask values, and recommend rotation.
- Changes outside the approved scope become recommendations, not edits.

## Style

Be concise and specific. Avoid generic advice like "add validation" without saying where and why.
