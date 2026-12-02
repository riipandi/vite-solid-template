# Reference card: acceptance criteria (from `create-specification` / `prd`)

A phase's validation line and a plan's test matrix are acceptance criteria: statements a stranger can run and agree with.
Three habits from the specification discipline keep them honest.

## Requirements, constraints, guidelines: kept distinct

- **Requirement** (must hold; testable): "closing the Dialog with Escape returns focus to the element that opened it."
- **Constraint** (bounds the how; not negotiable): "component styles come from design tokens; no raw hex colors or pixel literals outside `tokens.css.ts` and `colors.css.ts`."
- **Guideline** (the default; deviate with a reason): "prefer a Kobalte data attribute over a prop for styling a state."

A document that blurs these makes every disagreement unresolvable: the reader cannot tell a rule from a preference.
Label which kind a line is when the prose does not make it obvious.

## The Given-When-Then shape for behavioral criteria

```markdown
- **AC-1**: Given a TextField with the label "Reader name" and the value "Robert Langdon", when the user clears it and tabs away, then the field shows its error text and `aria-invalid` is `true`.
- **AC-2**: Given the app in dark mode, when the page reloads, then `<html data-theme="dark">` is set before first paint and no light flash is visible.
```

Given (the prestate, seeded and specific), When (the action, the exact event or command), Then (the observable, not the internal state).
"Then" observable means a test could assert it without reading minds.

## The measurable bar

Vague is unusable: "fast", "robust", "handles edge cases", "works correctly".
Concrete is a gate: a number, a command, a probe, a count: "the production build emits no chunk over 1024 kB", "`pnpm check` reports zero findings", "the page logs no `[CODE]` diagnostic".
A criterion a test could not assert is a wish, and wishes do not gate a phase.

## Non-goals are first-class

What the work will NOT do sits in its own section with a reason per line. Protecting scope is the point: a named non-goal cannot be scope-crept back in by accident, and a future reader who expected it finds the decision instead of a silence.
