# Agents Documentation Index

updated: 2026-12-02T13:59:41+07:00

Agent-only documentation. Start at the repo root `AGENTS.md` (workflow rules), then the core documents below. Everything else is reference, history, or contract; navigate from here.

## Core documents

| Path                                                                                                                    | Read it for                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `/AGENTS.md`                                                                                                            | Always-on rules: Solid 2 in one screen, the ambiguity protocol, workflow, subagents, skills, git.                        |
| `.agents/docs/index.md`                                                                                                 | This map.                                                                                                                |
| `.agents/docs/shape.md`                                                                                                 | Layout, toolchain, commands and gates.                                                                                   |
| `.agents/docs/rules.md`                                                                                                 | Cross-area rules: references, where a fact lives, dependencies, licences, sample data, secrets.                          |
| `.agents/docs/solid.md`                                                                                                 | Solid 2.0 contracts and traps.                                                                                           |
| `.agents/docs/styling.md`                                                                                               | Vanilla Extract, design token, and Kobalte contracts.                                                                    |
| `.agents/docs/architecture.md`                                                                                          | Decision records.                                                                                                        |
| `/PRODUCT.md`, `/DESIGN.md`, `/README.md`, `/CONTRIBUTING.md`, `/CHANGELOG.md`, `/.storybook/stories/design-system.mdx` | Human docs: purpose and principles; look and components; overview; setup and contribution; changes; the token reference. |

## Terms

- **Agent docs**: `.agents/docs/`, `AGENTS.md`, and the project skills in `.agents/skills/`. Written for agents, English, with `file:line` evidence.
- **Human docs**: `README.md`, `PRODUCT.md`, `DESIGN.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, and the Design System page in Storybook (`.storybook/stories/design-system.mdx`).
- **Parity**: a component in `src/components/core/` that matches its Reshaped counterpart's look and props on a Kobalte primitive (`roadmap/roadmap-00001-reshaped-parity.md`).

## Docs sync

A behaviour change and its documentation land in the same commit; `rules.md` ("Where a fact lives") names the file, and this map gets the matching row.

## Project skills (`.agents/skills/`)

| Skill        | Use it for                                                                       |
| ------------ | -------------------------------------------------------------------------------- |
| `agent-docs` | Every ledger or docs change: plans, issues, roadmap, handovers, index, archive.  |
| `handoff`    | Writing a handover on the owner's request.                                       |
| `web-verify` | The gates and the live check before a change claims done.                        |
| `deep-audit` | Evidence-based audit of a feature or the whole app; report in `audit/`.          |
| `rebase`     | Rebase the current branch onto the default branch, keeping uncommitted work.     |
| `ship`       | Commit, push, open the PR, merge after CI, then decide whether a release is due. |

Solid's own skills (`solid-2.0`, `solid-2.0-cheatsheet`, `reactivity-diagnostics`, `agent-loops`, `server-components`) are pnpm-managed links into `node_modules`. Global skills used here too: `security-review`, `clarity`, `run`.

## Ledger

Each file keeps its name for life; an archived file moves unchanged to `archive/`.

| Path        | Holds                                                       | Now                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ----------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `plans/`    | Plan contracts, run phase by phase on the owner's go-ahead. | None.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `issues/`   | Findings that outlive a turn.                               | `issue-00001-kobalte-resizable-strict-read.md` (open: Kobalte Resizable library diagnostic), `issue-00002-kobalte-form-parts.md` (open: Kobalte OTP and file field defects), `issue-00003-kobalte-choice-controls.md` (open: Kobalte Slider, RadioGroup, Tabs, and Collapsible defects), `issue-00004-kobalte-number-calendar-toggle-group.md` (open: Kobalte NumberField, Calendar, and ToggleGroup defects), `issue-00005-kobalte-overlays.md` (open: Kobalte Popover, Toast, and Tooltip defects), and `issue-00006-kobalte-menus-and-pickers.md` (open: Kobalte menu, Select, and Combobox defects). |
| `roadmap/`  | Parked or upcoming work with a named unlock.                | `roadmap-00001-reshaped-parity.md` (living: RI-1 landed, RI-2 and RI-3 parked).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `handover/` | Session compactions.                                        | `handover-00002-reshaped-parity-components.md` (done).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `audit/`    | Point-in-time audit reports.                                | `audit-00001-component-dependencies.md` (completed).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `archive/`  | Completed ledger files.                                     | `plan-00001-storybook-setup.md` (done), `plan-00002-reshaped-parity-components.md` (done), and `handover-00001-storybook-setup.md` (done).                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
