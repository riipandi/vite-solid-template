# Agents Instructions

Always-on rules. Detail lives in `.agents/docs/` (map: `index.md`). Before a change, read `.agents/docs/shape.md` (layout, commands) and the section of the area file it touches: `solid.md` (Solid 2.0 code), `styling.md` (Vanilla Extract, the design system, Kobalte), `rules.md` (cross-area), `architecture.md` (decisions).

## Solid 2.0 in one screen

Solid is not React, and 2.0 is not 1.x. The full contract is `.agents/docs/solid.md`; these three rules catch most bugs:

1. Props are read, not destructured; pass values, not accessors: `function C(props) { return <p>{props.name}</p> }` and `<C value={count()} />`.
2. `createEffect` takes two functions, compute (tracks) then apply (side effects): `createEffect(() => count(), (v) => { el.title = v })`.
3. Stores are written through the draft: `setStore((s) => { s.user.name = 'B' })`.

`createStore` comes from `solid-js`, DOM APIs (`render`, `dynamic`, `Portal`) from `@solidjs/web`, and `jsxImportSource` is `@solidjs/web`. Reads lag writes until the microtask or `flush()`; tests `flush()` before asserting. Fix a reactivity diagnostic at its cause; never silence one with `untrack`.

## Working rules

- Verify behaviour in the tree before documenting, testing, or building on it; a file, an export, or a doc entry is not proof. A claim in a plan or doc is a hypothesis until the tree confirms it.
- Early-stage project: no backward compatibility, no legacy shims; a replaced name or shape is removed.
- Do not add, remove, or rename a top-level directory unless asked; extend an existing module.
- No new dependency without the owner's approval (`rules.md`, "Dependencies").
- A comment carries what the code cannot (a why, a contract, a trap); never restate the next line. Comments use `/** ... */` blocks, never `//`. A comment in code or config never cites a plan, a roadmap entry, or a doc file; it states the reason itself. The trail lives in the docs and the commit message.
- Names describe what a thing does, never which plan made it: branch, test, function, file, and script names, and PR titles.
- Components use design tokens, never raw values: colours, units, radii, and text styles come from `src/styles/` (`styling.md`).
- Chat follows the user's language. Files, code, identifiers, and commit messages are English.
- Sample data comes from Dan Brown's novels and Harry Potter, never `John Doe`, `foo`, or lorem ipsum (`rules.md`, "Sample data").
- Never print a secret or rewrite a `.env` file without consent.

## Ambiguous decisions

Stop and ask before writing code, public APIs, or config when the request fits more than one module or component; implies an unnamed route, prop, token, or setting; is hard to undo (a component API others build on, a token name, a persisted format); or needs an invented product rule. A rule the docs already settle is not a question.

Ask in this shape, then wait; if the owner already chose in the thread, do not re-ask (confirm only a delta that new facts cause):

```text
Unclear: <decision>. A wrong pick means <cost>.

1. <option>: <consequence>
2. <option>: <consequence>  [recommended: <one reason>]
3. Other: reply with the design you want
```

## Workflow

- **Docs sync.** A change lands its documentation in the same commit; `rules.md` ("Where a fact lives") says which file. Outdated prose is a defect of the change. The `agent-docs` skill carries the closing sweep.
- **Findings.** A finding that outlives the turn goes to `.agents/docs/issues/` when found (`agent-docs`).
- **Plans.** A plan in `.agents/docs/plans/` is a contract; it runs only on the owner's explicit go-ahead, phase by phase.
- **Validation.** Run the gates in `shape.md` ("Commands") before claiming a change works (`web-verify`). A change to what renders or how input is handled also needs a live check in the browser, in light and dark mode: the unit suite never sees the full page. A component is checked in Storybook (`pnpm storybook`, the Theme toolbar; `run` skill), a page in `pnpm dev`.
- **Owner check.** When finished work leaves something for the owner, end the chat reply with an `Owner check` section: a numbered list of actions, each saying what to do and why. It covers a check only the owner can do, a decision or feedback the agent needs, a command the agent was denied (give it as `! <command>`), and a push or cleanup waiting for approval.
- **Library docs.** Check a library against the version in `pnpm-lock.yaml`; its source in `node_modules` wins over docs. Before writing or changing a component, read the docs for each library it touches, then confirm the API in `node_modules`:
  - Kobalte: the index https://kobalte.dev/llms.txt, each page at `https://kobalte.dev/docs/core/components/<name>.md`; source `node_modules/@kobalte/core/dist/<name>`.
  - Solid 2.0: the `solid-2.0` and `solid-2.0-cheatsheet` skills and `node_modules/solid-js/CHEATSHEET.md`; never 1.x docs or memory.
  - Vanilla Extract: https://vanilla-extract.style/documentation/ (`style`, `recipe`, `sprinkles`, `createGlobalTheme`, layers); source `node_modules/@vanilla-extract/*`, plus `@kobalte/vanilla-extract` for `componentStateStyles`.
- **Audience.** `.agents/docs/` is for agents (English, `file:line` evidence). Human docs are `README.md`, `PRODUCT.md` (purpose, users, principles), `DESIGN.md` (look and components), `CONTRIBUTING.md`, `CHANGELOG.md`, and the Design System page in Storybook (`.storybook/stories/design-system.mdx`, the token reference): no internals beyond what a contributor needs.

## Subagents

Match the model to the work:

- **Haiku 5.5** for commits and light tasks: `committer` (stage, commit, push, PR and release chores, small doc or config edits), `scout` (narrow read-only lookups), and `tester` (gates, reproductions, live checks).
- **Sonnet 5.5** for medium tasks: `executor` runs approved plan phases and other implementation work, `researcher` handles research (comparing libraries or approaches, reading upstream source, small scratch experiments), and `painter` handles UI design (components, tokens, pages, icons), escalating to the main thread when the work gets harder.
- **Opus 5.5** in the main thread for thinking, design (graphic or system), brainstorming, research that needs advanced reasoning, and heavy tasks.

Project agents live in `.claude/agents/`, each with its model in the frontmatter. Use them instead of a fork; a fork always runs on the main model. A commit's attribution trailer names the model that actually made it.

Delegate by default. The main thread reads, decides, designs, and coordinates; each piece of execution goes to the matching agent: a lookup to `scout`, research to `researcher`, testing and verification to `tester`, and commits, pushes, PR merges, release chores, and small doc or config edits to `committer`. Independent pieces run in parallel.

Where two agents fit, this order decides:

- **A plan phase goes to `executor`**, even when the phase is UI work: the executor owns the plan's contract, its phase statuses, and one commit per phase. When a plan is mostly visual, the coordinator may ask `painter` for the design before the phase and a visual review after it.
- **`painter` takes design work outside a plan**: a look to settle before a plan is written, token changes, component looks, and quick visual fixes the owner reports from a screenshot.
- **`researcher` informs, never edits the repo**; `tester` verifies and adds tests when the brief asks, never fixes product code; `committer` never changes code beyond the brief and stops on a failing check.

Agents that run at the same time on overlapping files each work in their own git worktree (the Agent tool's `isolation: "worktree"`). Every brief names the branch, what to stop for, and the report's `Owner check`.

## Skills

A skill advises; this file and `.agents/docs/` win. Project skills live in `.agents/skills/` (`.claude/skills` links there); the Solid skills there are installed by pnpm from `node_modules`.

- `agent-docs`: any ledger or docs work (plan, issue, roadmap, handover, audit, index).
- `handoff`: writes a handover on request.
- `web-verify`: before a change claims done.
- `deep-audit`: evidence-based audit of a feature or the whole app; reports go to `.agents/docs/audit/`.
- `rebase`: sync the current branch onto the default branch, keeping uncommitted work without stash.
- `ship`: commit, push, PR, merge, and, when the merged work warrants it, the release.
- `solid-2.0`, `solid-2.0-cheatsheet`, `reactivity-diagnostics`, `agent-loops`, `server-components`: Solid's own references.

Global skills used here too: `security-review`, `clarity` (commit and PR text, docs), `run` (live checks).

## Git

- New work never starts on `main`. Run `git branch --show-current` before the first edit; on `main`, create a branch for the work (`feat/…`, `fix/…`, `docs/…`, `release/vX.Y.Z`) and work there. Subagents stay on the branch the brief names. The work reaches `main` through a pull request.
- Stage explicit paths and check `git status`; never `git add -A` or `git add .`.
- Message: `{feat,fix,docs,refactor,test,chore,ci}[(scope)]: <concise message>`. Never push unasked.
- Commit only when asked; a plan go-ahead covers its phases' commits. Otherwise recommend the message and paths.
- Never `git reset --hard`, `git checkout .`, `git clean -fd`, `git stash`, `git commit --no-verify`, or `git push --force`.
