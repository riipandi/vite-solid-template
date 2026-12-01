---
status: done
created: 2026-12-02T06:12:32+07:00
plan: plan-00001-storybook-setup
wave: none
---

# Handover: Storybook 11 set up on Solid 2.0 with stories for four components

## What this session did

Plan-00001 ran in full on `solid-v2`: Storybook 11.0.0 with `storybook-solidjs-vite@11.0.0-next-20261201212654` (exact), a Vitest split into `unit` and `storybook` projects, a separate `.storybook/vite.config.ts`, a theme toolbar that writes `<html>` and never the cookie, story gates (axe at `error`, `console.error` and Solid `[CODE]` diagnostics, phone-width overflow), and stories for Button (18), View (7), Text (11), and ThemeToggle (2), plus four catalog pages. The 54 placeholder stories were deleted with `git rm` on the owner's go-ahead. The decisions are in `architecture.md` ("Storybook 11 runs the stories…", "The Storybook theme toolbar…"); the story rules are in `rules.md` ("Stories").

On the owner's request the design system reference moved from `docs/design-system.md` to `.storybook/stories/design-system.mdx` (`git mv`, the Design System page in Storybook) and the `docs/` directory is gone; every live reference follows (plan-00001 D9). `plan-00002-reshaped-parity-components.md` still names the old path once (its "Foundations" row), which the owner told the executor to leave.

Ledger moves: `plan-00001-storybook-setup.md` is `done` and moved to `archive/`; `plan-00002-reshaped-parity-components.md` is unblocked (its stale Storybook lines were corrected) and still awaits the owner's approval.

## Commits (this slice)

- `chore(storybook): add Storybook 11 with the Solid framework and split Vitest projects`: seven dev dependencies, `minimumReleaseAgeExclude`, the Vitest `projects`, `.storybook/vite.config.ts`, and `main.ts`.
- `feat(storybook): configure preview, theme toolbar, and story gates`: preview, decorator, docs container, manager, scripts, typecheck coverage of `.storybook/`.
- `feat(storybook): add stories for Button, View, Text, and the theme toggle`: the stories, the catalog pages, the placeholder deletion, `storySorts`.
- `docs: record the Storybook setup and close plan-00001`: docs sync, ledger close, this handover.

## What stayed open / the trap

Open: `addon-mcp` starts with the Solid framework, but its MCP endpoint was not exercised against an agent client. The owner's staged deletion of `.agents/docs/plans/.gitkeep` and the `.claude/settings.json` edit (`git rm *.gitkeep` allowance) were not part of this work and were left out of its commits.

Trap: a Storybook dev server started with `pnpm storybook` survives `pkill -f "storybook dev"`; a second start then fails on port 24678 and the old server keeps answering with stale config. Kill it by port (`kill $(lsof -nP -tiTCP:6006 -sTCP:LISTEN)`), and check `index.json` after a `main.ts` change. Storybook 11 reads the sidebar order from `storySorts` in `main.ts`, not from a `preview` parameter, and `--no-open` no longer exists.
