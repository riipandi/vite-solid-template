# Conflicts

Which conflicts the `ship` skill resolves on its own, and which go to the owner.

## Resolve: both sides added

Two branches each added entries under `## [Unreleased]` in `CHANGELOG.md`:

```text
<<<<<<< HEAD
### Changed

- The Dialog returns focus to its trigger on close.
=======
### Added

- A `Skeleton` component with a pulse animation.

### Changed

- The Badge reads its tone from a data attribute.
>>>>>>> origin/main
```

Keep every entry, one heading per kind, in Keep a Changelog order (Added, Changed, Deprecated, Removed, Fixed, Security):

```text
### Added

- A `Skeleton` component with a pulse animation.

### Changed

- The Badge reads its tone from a data attribute.
- The Dialog returns focus to its trigger on close.
```

The same rule covers rows added to a doc table, lines added to an index, and imports added to one import list or an export barrel (`index.ts`): keep both, in the file's order.

## Resolve: one side edited a long line the other also edited

A one-line table row in `.agents/docs/shape.md` changed on both sides for different facts. Take the default branch's line, then reapply this branch's edit as a text replacement (find the phrase it changed in `git show <commit> -- <file>`), and check both facts are present.

## Regenerate: lockfile and generated files

`pnpm-lock.yaml` is never merged by hand. If it conflicts, resolve `package.json` first, then take the default branch's lockfile (`git checkout origin/<default> -- pnpm-lock.yaml` for a merge; during a rebase `--ours` is the default branch side) and run `pnpm install` so pnpm re-applies this branch's dependency changes. Stage the result. The same goes for any tracked generated file (`file-routes.d.ts` when it is tracked): regenerate it with the tool (`pnpm dev` or `pnpm build`), do not merge it.

## Ask: anything about behaviour

Stop and show both sides when the conflict is in component logic, reactive state, a test's expected value, a decision record's wording of a rule, a design token value, a route path, or a recipe's variants. Say what each side does and which you would keep; wait for the owner.

## After resolving

`git add <file>` for each, `git status --short` shows no `UU`, then continue (`git rebase --continue`, or `git commit --no-edit` for a merge). The test run in step 4 counts only after the last resolution.
