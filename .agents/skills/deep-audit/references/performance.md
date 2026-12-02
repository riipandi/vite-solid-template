# Performance and Optimization

Core rule: **measure first, optimize second.** Every recommendation carries evidence (profile, benchmark, timing, bundle size) or is labeled "analysis-based, not measured". Optimizations that add complexity without measurable benefit are rejected.

## Reactivity

- Scopes that re-run more than the change needs: wide reads in a memo, a store read at the top of a component, an effect compute that reads more than it applies. Use `captureArtifact` with `expectRerunBudget`, and the diagnostics `whyDidRun` and `costs` probes (`.agents/skills/agent-loops/SKILL.md`).
- `HOT_SCOPE_*` diagnostics: a scope spending real time inside one window. Fix the cause named in `.agents/skills/reactivity-diagnostics/SKILL.md`.
- A derived value recomputed in several places where one `createMemo` fits; or a memo wrapping a trivial read.
- Lists: `<For>` with the right `keyed` mode; no `.map()` in JSX that recreates every row on each change; a very long list rendered whole.

## Bundle and load

- Build output size: `pnpm build` prints chunk sizes; `chunkSizeWarningLimit` is 1024 kB in `vite.config.ts`. Large dependencies imported for one function; a whole library where a subpath import fits (Kobalte components are imported by subpath).
- Route splitting: `fileRoutes({ codeSplitting: false })` is the current setting. Changing it is a decision to record, not a tweak.
- Fonts: `@fontsource-variable/*` subsets and `font-display`; preload only what the first paint needs; no font loaded and unused.
- Images: explicit width and height to avoid layout shift, modern formats, lazy loading below the fold (the `Image` component), no oversized files in `public/`.
- Vanilla Extract compiles to static CSS at build time. A style that depends on runtime values should use CSS variables (`assignInlineVars`) rather than generating classes at runtime. Check the CSS output for duplicated or unused rules.

## Rendering and the browser

- Layout thrash: reading layout (`getBoundingClientRect`) and writing styles in a loop.
- Animations on layout properties instead of `transform` and `opacity`; missing `prefers-reduced-motion` handling.
- Scroll and resize handlers without throttling; observers created per item.
- Heavy work on the main thread during input handling.

## CPU and algorithms

- Quadratic work on large lists: repeated linear searches where a map or set fits; repeated sorts of the same data.
- Regular expressions with backtracking risk inside per-keystroke handlers; compile once.

## Network

- Waterfalls: dependent requests that could start together; the same request fired from several components (dedupe through one memo or a shared source).
- No caching strategy where data is stable; no cancellation when the input changes.

## Dedupe and unnecessary complexity

The same logic in more than one place; near-identical components; single-implementation abstractions without a reason; pass-through wrapper layers; props for cases that never occur; recipes with variants nothing uses. Consolidate when there is one clear source of truth, and protect the change with tests first.

## Recommendation format

Problem -> evidence or measurement -> proposed change -> expected benefit -> risk or trade-off -> effort (S/M/L).
