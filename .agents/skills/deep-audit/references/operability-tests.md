# Operability and Test Quality

## Operability

- Console: no `console.log` left in shipped code; no `[CODE]` Solid diagnostics; no unhandled promise rejections in normal flows.
- Error handling: errors are not swallowed; `<Errored>` boundaries sit where a failure should not take the page down, with a fallback the user can act on (and `reset`); internal detail stays out of the UI.
- Responsiveness: a slow request never freezes input; pending state is shown through `<Loading>` or `isPending`; work is cancelled or ignored when the user leaves the route.
- Configuration: `import.meta.env` values are read in one place, validated at startup (fail fast), safe defaults, no environment-specific values in code. Only `VITE_`-prefixed values reach the bundle, so anything secret is a finding.
- Accessibility as an operability concern: landmarks, headings order, focus visible, reduced-motion respected, color contrast in light and dark.
- Build: `pnpm-lock.yaml` is committed and `pnpm build` reproduces from it; the dependency set stays small and approved (`rules.md`, "Dependencies"); `tsc -b` runs before the Vite build.
- SEO and metadata where relevant: title and meta through `@solidjs/meta`, the theme script's cookie handling consistent between server and client.

## Test quality

- Coverage of critical flows and failure paths, not just a coverage percentage.
- Flaky tests (timing, ordering, shared DOM or cookie state between tests, a missing `flush()`) -> stabilize or quarantine with a note. Reset cookies and `<html>` data attributes in `beforeEach`, as `theme-toggle.test.tsx` does.
- Tests run in a real browser (Vitest browser mode, Chromium), so assert what a user perceives: roles, accessible names, text, focus, ARIA state; query with `getByRole` before test ids.
- Reactivity gates: component tests wrap a representative scenario in `captureArtifact` and assert `expectNoDiagnostics`; a re-run budget (`expectRerunBudget`) catches accidental over-subscription.
- Over-mocking: prefer the real Kobalte component, the real router, and a real DOM over mocks. Mock only the network boundary.
- Tests asserting implementation (class names, internal signals) instead of behavior; brittle under refactor.
- Missing tests for keyboard paths, focus return from overlays, disabled and error states, controlled and uncontrolled modes, and both color modes.
- End to end: Playwright (`pnpm e2e`) covers cross-route user flows. If no suite exists yet, record that as a limitation rather than a defect.
- Test data uses Dan Brown and Harry Potter names (Robert Langdon, Hermione Granger), never John Doe, foo, or lorem.
