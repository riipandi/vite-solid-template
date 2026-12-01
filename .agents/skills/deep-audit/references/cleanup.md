# Cleanup and Dedupe

Goal: shrink the surface area that must be maintained without changing behavior that is still needed.

## What to look for

- **Dead code**: components, hooks, routes, recipes, sprinkles properties, and tokens with no consumers; unreachable branches; unused props, parameters, and imports; code behind flags that are always on or off.
- **Solid 1.x leftovers**: `createResource`, `<Suspense>`, `<ErrorBoundary>`, `onMount`, `createComputed`, `mergeProps`/`splitProps`, `classList`, `Index`, `batch`, and imports from `solid-js/store` or `solid-js/web`. None of these exist in 2.0 (`AGENTS.md`, "1.x to 2.0 corrections"); they are defects, not cleanup.
- **Obsolete/legacy**: finished migrations (the StyleX to Vanilla Extract move left in comments or config), compatibility code for unsupported browsers, polyfills the `esnext` target does not need.
- **Shims/backward compatibility**: adapters, aliases, "temporary" wrappers, re-exports, fallbacks to old behavior. Identify the consumers and whether they still exist.
- **Test shims**: mocks of Kobalte or the router that duplicate real behavior, duplicate test helpers, unused fixtures in `src/fixtures/`, permanently skipped tests, tests that only exercise mocks, stale snapshots.
- **Stale artifacts**: old comments/TODO/FIXME, docs out of sync with code (`.storybook/stories/design-system.mdx`, `.agents/docs/`), `import.meta.env` keys nothing reads, unused dependencies, dead scripts in `package.json`, generated files no longer used.
- **Duplication**: copies of logic, constants, types, color values, spacing values, and validation across places. A raw hex color or pixel value outside the token files is duplication of a token.

## Verify before deleting

1. Run `pnpm knip` and read its report for unused files, exports, and dependencies. Treat it as a lead, not proof: it cannot see string-built keys.
2. Search static references (grep/LSP/find-usages), including names used as strings.
3. Check dynamic usage: file-based routes (`src/routes/` registers files by name through `filesystem-routing`, so a route file with no importer is not dead), generated types (`file-routes.d.ts`), Vanilla Extract class names consumed through recipes, context lookups, string keys.
4. Check external consumers: documentation, the README's examples, anything a template user copies.
5. Run tests with coverage (`pnpm test:coverage`); see whether the code ever executes.
6. Read the history (`git log -S`, blame) for the reason it exists.

## Confidence levels

- **High** (no static or dynamic references, tests green without it) -> propose deletion directly.
- **Medium** (possible dynamic or external use) -> ask the user with options: delete / deprecate with a note first / keep. Recommend based on the evidence.
- **Low** -> do not delete; record as an open question.

## How to execute

Separate batch from bug fixes; one category per commit; run `pnpm typecheck`, `pnpm test`, and `pnpm build` after each batch; state exactly what was removed and the evidence. After deleting, clean up leftovers (imports, config, docs, now-unused dependencies in `package.json`).
