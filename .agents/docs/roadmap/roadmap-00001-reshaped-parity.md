---
status: living
created: 2026-12-02T05:33:21+07:00
updated: 2026-12-02T13:59:41+07:00
references: ../styling.md, ../architecture.md
---

# Roadmap: Reshaped component parity on Kobalte

Phase 1 reaches parity with Reshaped's components. Each component is built on its Kobalte primitive for behaviour and props; Reshaped supplies only the look (owner, 2026-12-02). The placeholders left in `src/components/core/` are Kobalte folders with no Reshaped counterpart.

## Status

| ID   | Entry                                  | Status | Where                       | Updated    |
| ---- | -------------------------------------- | ------ | --------------------------- | ---------- |
| RI-1 | Components with a Kobalte primitive    | landed | `src/components/core/`      | 2026-12-02 |
| RI-2 | Components without a Kobalte primitive | parked | `src/components/extra/`     | 2026-12-02 |
| RI-3 | Tabs scroll controls                   | parked | `src/components/core/tabs/` | 2026-12-02 |

## Phase 1

### RI-1: components with a Kobalte primitive

- status: landed (plan-00002, phases 3 to 9: da50628 to cde3f24; the ledger closed in the phase 10 commit) · updated 2026-12-02

Every Kobalte folder with a Reshaped counterpart now exports a tested component with stories in `src/components/core/`: button, divider, skeleton, badge, link, image (with Avatar), card, alert, progress, resizable, text-field, otp-field, file-field, checkbox (with CheckboxGroup), radio-group, switch, slider, toggle-button, collapsible, accordion, tabs, breadcrumbs, pagination, number-field, toggle-group, calendar, popover, tooltip, dialog, drawer, toast, dropdown-menu, context-menu, select, and combobox; `View`, `Text`, and `Icon` sit in `extra/`. `grep -rl "TODO: Reshaped parity, phase 1." src/components/core` returns nothing. The decisions are D1 to D56 in `archive/plan-00002-reshaped-parity-components.md`; the Kobalte defects found on the way are `issues/issue-00001` to `issue-00006`.

### RI-2: components without a Kobalte primitive

- status: parked (unlock: the owner opens it) · updated 2026-12-02

Loader, LoaderText, ProgressIndicator, Table, Carousel, ScrollArea, Grid, Container, Hidden, HiddenVisually, IconToggle, FormControl (Icon is built: `src/components/extra/icon/`, plan-00002 D3). Each would be built in `src/components/extra/`.

Kobalte folders with no Reshaped counterpart stay unmarked: alert-dialog, the colour fields, date-field, date-picker, hover-card, menubar, meter, navigation-menu, rating, search, segmented-control, separator, statistic, steps, time-field.

### RI-3: Tabs scroll controls

- status: parked (unlock: the owner asks for Reshaped's scroller) · updated 2026-12-02

A `Tabs.List` wider than its container scrolls sideways under a thin scrollbar (`plan-00002`, D36 and D41). Reshaped adds chevron buttons and an edge fade for the same case (`scrollable`); that is more code than parity needs now.
