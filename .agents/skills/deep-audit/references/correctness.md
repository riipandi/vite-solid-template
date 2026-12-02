# Correctness

Goal: confirm each flow behaves as expected, including with odd input or failing dependencies.

## Determining "expected"

Order of truth sources: the decisions in `.agents/docs/architecture.md`, `.agents/docs/solid.md`, and `.agents/docs/styling.md` -> existing tests -> current code behavior. If sources conflict or are missing, ask the user what the correct behavior is. Do not treat current behavior as correct by default.

## Solid 2.0 reactivity checklist

These are the most common sources of real defects here, because Solid 2.0 is not React and not Solid 1.x.

- Props are read, not destructured: `function C({ name })` loses reactivity. Pass values, not accessors (`<C value={count()} />`).
- `createEffect` takes two functions (compute, then apply). A one-argument effect that writes to the DOM in the compute is wrong.
- Stores are written through the draft: `setStore(s => { s.user.name = 'B' })`, not path arguments or `produce`.
- No reactive reads at the top of a component body; read in JSX, a memo, or an effect's compute. `untrack` used to silence `STRICT_READ_UNTRACKED` hides a stale value.
- Flow callbacks (`<For>`, `<Show>`, `<Match>`) are owners, not tracking scopes: read their accessor arguments in JSX.
- `<For>` default gives a raw item and an index accessor; `keyed={false}` gives an item accessor and a plain number.
- Async data is a memo under `<Loading>`, failures under `<Errored>`; `isPending(() => d())` for pending state.
- Any `[CODE]` line in the dev console is a finding; map it with `.agents/skills/reactivity-diagnostics/SKILL.md`.

## Per-flow checklist

- Happy path works end to end, including what the screen shows.
- Input validation: empty input, very long input, Unicode and RTL text, emoji, wide and combining characters, whitespace-only values, numbers at the min, max, and step edges (number field, slider), pasted values (OTP field).
- Routing: unknown paths reach the 404 route, nested routes (`src/routes/users/`) render inside their layout, params that are missing or malformed, back and forward navigation, a deep link opened cold.
- Forms: validation message timing, error association (`aria-describedby`), reset, disabled and read-only states, submit while pending.
- Error paths: a failed fetch, a rejected action, a thrown error in a child. Is the error shown through `<Errored>`? Is the state left consistent, and does it heal?
- Keyboard and focus (Kobalte provides most of it; verify the wiring): Tab order, Escape closes overlays, focus is trapped in a Dialog and returns to the trigger, arrow keys in menus, tabs, radio groups, and selects; every interactive element has an accessible name.
- Theming: light, dark, and system modes; `data-theme` on `<html>` is set before first paint; every component reads colors from tokens so both modes work; contrast holds in both.
- Responsive: narrow (about 320 px), tablet, and wide widths; long text wraps or truncates by design; no horizontal scroll.
- Controlled and uncontrolled use: a component given `value` and `onChange` and one given only `defaultValue` both behave.
- Refresh: state after a reload or navigation matches the persisted source (cookie, URL, storage); no stale selection.
- Lists: first and last item, an empty list, a selection beyond a list that shrank.
- Text handling: string length is not display width; do not slice strings at code unit offsets that may split a surrogate pair.
- Configuration: safe defaults, behavior when an `import.meta.env` value is missing.

## Commonly missed bug patterns

Equality vs identity on objects and store proxies, shared mutation of arguments, `undefined` checks after use, errors wrapped and losing their type, cleanup overwriting the original error, stale caches, `NaN` and floating-point steps in numeric fields, off-by-one at the last item, partial-failure handling in batch operations, date and time zone handling (calendar), locale-dependent formatting, and `key` or `keyed` misuse in lists that resets component state.
