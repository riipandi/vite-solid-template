# Concurrency and Resource Leaks

A browser app is single-threaded, so the races here are between async work and the user, and between reactive writes and reads. Leaks are listeners, timers, observers, and growing state.

## Races and async

- Stale results: an async memo or `fetch` that finishes after the input changed and writes into the current view. In Solid 2.0, derive async data in a memo under `<Loading>` so the runtime drops the stale result; a manual `fetch` in an event handler needs an `AbortController` or a request token, and a stale result is dropped.
- Reads lag writes: `setX(1); x()` returns the old value until the microtask or `flush()`. Code that writes then reads in the same tick, outside a test, is a bug candidate; in tests, a missing `flush()` before an assertion is a flaky test.
- Writes in the wrong place: a write inside a memo, an effect's compute function, or a component body throws in dev. Writes belong in event handlers, `onSettled`, or actions.
- Mutations without coordination: a server write that does not use `action(...)`, so pending and optimistic state are not tracked, or one that forgets `refresh(d)` and leaves the view stale.
- Check-then-act on browser state: read `localStorage` or a cookie, decide, then write, with another tab changing it between. Handle the failure of the second step; do not trust the first.
- Double submit: a form or button that can fire twice before the first call settles.
- Handler binding: `onClick={cond() ? a : b}` binds once. Decide inside a stable handler.
- Deadlock-like states: an action that yields a promise that never resolves (`until(...)` without a `timeout`), leaving the UI pending forever.

Verification: a test that forces the interleaving (resolve the second request before the first), `captureArtifact` for the re-run story, and `flush()` at each step.

## Memory, handles, and resources

- Listeners added to `window`, `document`, or an element outside Solid's event system and never removed. Setup that needs teardown goes in `onSettled(() => { setup(); return cleanup; })`.
- Timers (`setTimeout`, `setInterval`, `requestAnimationFrame`) with no cleanup path.
- `ResizeObserver`, `IntersectionObserver`, `MutationObserver`, and `matchMedia` listeners never disconnected. The theme provider's `prefers-color-scheme` listener is the model to compare against.
- Portals and overlays (Kobalte Dialog, Popover, Toast, Tooltip) that leave nodes or scroll locks behind when unmounted while open.
- Stores and caches that grow without bound (no size cap, no eviction): toast queues, history, search results.
- Object URLs (`URL.createObjectURL` for file fields and image previews) never revoked.
- Large lists rendered whole where `<For>` over a window, or a virtualized list, would do.
- Fetches with no timeout and no way to be abandoned when the user leaves the route.

Verification: mount and unmount the component in a loop and compare the count of listeners, timers, and detached DOM nodes before and after (browser devtools memory snapshot, or a counting spy on `addEventListener`); check that an open overlay closes cleanly on route change.
