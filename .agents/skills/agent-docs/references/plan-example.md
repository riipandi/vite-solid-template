---
status: awaiting-approval
created: YYYY-MM-DDTHH:MM:00+07:00
updated: YYYY-MM-DDTHH:MM:00+07:00
phases:
  - id: 1
    title: <the contract or type change>
    status: pending
    note: none
  - id: 2
    title: <the implementation>
    status: pending
    note: none
  - id: 3
    title: Docs sync, ledger close, handover
    status: pending
    note: none
  - id: 4
    title: Final validation
    status: pending
    note: none
---

## <Verb the outcome>: <the one-sentence scope>

> Example plan document, generic names throughout. The shape is the
> lesson; substitute the repository's real surfaces.

### Objective

<What this plan settles or ships, in three sentences: the finding or request that caused it, what the tree will look like after, and the one boundary the plan does not cross.>

### Current state (verified in the tree, YYYY-MM-DD)

- **<Claim 1>**: `<path/file.tsx:LINE>` names the code as it stands today, quoted or paraphrased precisely.
- **<Claim 2>**: the absence or behavior the plan responds to, with the search that proved it (absence claims name their search).
- **<Claim 3>**: the decision or record this plan extends or closes, with its reference.

### Decisions

- **D1 (date): <the pick, stated as fact>.** <The reason that survived the alternatives, specific to this tree.> The cost the pick carries:
  <the trade-off, named>.
  Rejected: <alternative>, <the evidence-backed reason it lost>.
  Rejected: <alternative>, <the reason>.
- **D2 (date): <the second fork, resolved>.** <Reason.> Rejected: <the alternative and its reason>.

### Shape and enforcement points

| What                   | Where                            | The record                              |
| ---------------------- | -------------------------------- | --------------------------------------- |
| <The contract>         | `rules.md`, <the section>        | <what the next reader must know>        |
| <The reasoning>        | `architecture.md`, <the section> | <D1/D2's record>                        |
| <The Solid contract>   | `solid.md`, <the section>        | <the sentence the next change needs>    |
| <The styling contract> | `styling.md`, <the section>      | <the token or recipe rule it adds>      |
| <The closed finding>   | the issue, archived              | <the owner's pick, the date, this plan> |

### Execution rules

- **Atomic commit per phase** is authorized; each phase's heading names its suggested commit message; the owner's per-phase go-ahead authorizes that phase's commit and nothing else.
- **Execution waits for the owner's explicit "continue with phase N".** When the phases have all landed, the agent stops and recommends the closing commit message with its paths; it does not commit the closing state on its own.
- <Project policies restated as the owner grants them, such as a dependency being approved. Absent a grant: no new dependency, no compatibility shim.>
- **The owner's parallel work is untouchable:** <the files and directories the owner named for this working session>.
- **Per-phase validation runs before each phase's commit.**
- **Live check only when relevant**: recorded n/a otherwise, never skipped silently.

### Phases

1. **<The contract or type change>**: <what lands>. Validation: <the exact command or probe that proves it>. _Commit: `<type>(<scope>): <the message>`._
2. **<The implementation>**: <what lands>. Validation: <the command>; the edge cases from the matrix rows it touches. _Commit: `<type>(<scope>): <the message>`._
3. **Docs sync, ledger close, handover**: the records land (rules / architecture / solid / styling), the issue flips and archives, the index rows move, the handover carries the decisions. Validation: the docs' claims diff-checked against the landed code; the index agrees with the tree. _Commit: `docs: <the message>`._
4. **Final validation**: the matrix below, run over the tree as it stands. Validation: the matrix green end to end. _Commit: none if green; the ledger note rides the docs phase._

### Test matrix

| What        | How                                                                   | Green                                |
| ----------- | --------------------------------------------------------------------- | ------------------------------------ |
| Types       | `pnpm typecheck`                                                      | 0 errors                             |
| Format/lint | `pnpm check`                                                          | No drift, 0 findings                 |
| Unit        | `pnpm test <the touched test file>`                                   | The new behavior + its failure paths |
| Diagnostics | `expectNoDiagnostics` in the touched test; no `[CODE]` in the console | None fired                           |
| Build       | `pnpm build`                                                          | Builds                               |
| Full suite  | `pnpm test`                                                           | All green                            |
| Live check  | the `run` skill, the changed route in light and dark mode             | <the observable on screen>           |
| E2E         | `pnpm e2e` for a changed user flow, else n/a with the reason          | <the flow green, or n/a>             |

### Explicitly out of scope

- **<The tempting neighbor>**: <the reason it stays out>.
- **<The deferred mechanism>**: <the trigger that would open it>.
