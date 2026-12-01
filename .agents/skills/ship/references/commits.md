# Commits

How the `ship` skill splits work into atomic commits without interactive git.

## Grouping

One commit is one reason to change: a component with its recipe, tests, and docs; a fix with its regression test; a refactor that changes no behaviour; a CI change. Each commit builds and passes the gate (`pnpm typecheck`, `pnpm check`, `pnpm test`, `pnpm build`) on its own; when two units depend on each other, the one depended on goes first.

Signals that changes belong apart:

- They would get different commit types (`feat` and `ci`).
- One could be reverted without breaking the other.
- The owner made one of them (an edit you did not make and were not asked to ship stays out; ask if unsure).
- A formatting sweep (`pnpm format`) touching many files is its own `chore` commit, never mixed into a behaviour change.

## Staging whole files

```sh
git add src/components/core/dialog/dialog.tsx src/components/core/dialog/dialog.test.tsx .storybook/stories/design-system.mdx
git status --short
git commit -F /tmp/vite-solid-template-msg.txt
```

A dependency change stages `package.json` and `pnpm-lock.yaml` together.

## Staging part of a file

`git add -p` is interactive and unavailable. Write the hunks you want as a patch and apply it to the index only:

```sh
git diff -- src/components/core/tabs/tabs.tsx > /tmp/vite-solid-template-tabs.diff
# edit /tmp/vite-solid-template-tabs.diff: keep the hunks of this unit, delete the others (whole @@ blocks)
git apply --cached --check /tmp/vite-solid-template-tabs.diff
git apply --cached /tmp/vite-solid-template-tabs.diff
git diff --cached --stat
```

The working tree keeps every change; only the index takes the chosen hunks. When a hunk mixes two units, split the edit in the file instead (commit one state, then make the second edit).

## Message

```text
feat(dialog): return focus to the trigger on close

<why, only when the subject and the diff do not make it obvious>

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
```

Use the trailer from the session's attribution reminder; the line above is an example.

## Never

`git add -A`, `git add .`, `git commit --no-verify`, `git commit --amend` on a pushed commit, or a commit on the default branch.
