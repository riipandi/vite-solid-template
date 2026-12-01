# PR title and body

Written from the actual diff and commits (`git log origin/<default>..HEAD`, `git diff origin/<default>...HEAD --stat`), never from the plan's intent alone. English, plain words (`clarity` skill). At most about 20 lines before the trailer.

## Title

Imperative, under about 70 characters, conventional prefix when one change dominates: `fix(dialog): return focus to the trigger on close`. A stack of several features: `feat: add Skeleton, theme toggle, and tokenized spacing`.

## Body

```markdown
## Summary

- <what changed and why, one to three bullets>

## Changes

- **<area>:** <the change that matters to a reviewer>
- **<area>:** <…>

## Testing

- `pnpm typecheck`, `pnpm check`, `pnpm build`: pass.
- `pnpm test`: <N> passed, <M> skipped. No Solid diagnostics fired.
- Live check: <which route or component, light and dark, which widths>, or "none: <reason>".

## Heads-up

- <an action the merger must take: merge #18 first; run `pnpm install` after pulling>

## Notes

- <context: a recorded decision and where it is recorded; a known limit>

Closes #<n>

🤖 Generated with [Claude Code](https://claude.com/claude-code)
```

Drop `## Heads-up` and `## Notes` when empty. The last line is the PR trailer from the session's attribution reminder.

## What goes where

- **Testing** says what ran and its result, and a pre-existing failure verified on the default branch: "`pnpm audit` reports an advisory in a transitive dependency on `main` too, unrelated". When the repository has no CI, say the gate ran locally.
- **Heads-up** is actions: merge order for stacked branches, a new dependency the owner must know, a dependency install, an owner check that needs a real browser or device.
- **Notes** is context: a behaviour decision (name its `architecture.md` record), a new rule, a limit left on purpose.

## Example

```markdown
## Summary

- Closing the Dialog with Escape left focus on the page body, so keyboard users lost their place. Focus now returns to the element that opened it.

## Changes

- **Dialog:** `onCloseAutoFocus` restores focus to the trigger; a controlled Dialog without a trigger falls back to the last focused element.
- **Tests:** a keyboard test opens the Dialog from a button, presses Escape, and asserts focus is back on the button.

## Testing

- `pnpm typecheck`, `pnpm check`, `pnpm build`: pass.
- `pnpm test`: 41 passed, 0 skipped. `expectNoDiagnostics` clean.
- Live check: the dialog demo route in light and dark mode at 390 px and 1280 px.
```
