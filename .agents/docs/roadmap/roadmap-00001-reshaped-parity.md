---
status: living
created: 2026-12-02T05:33:21+07:00
updated: 2026-12-02T12:06:00+07:00
references: ../styling.md, ../architecture.md
---

# Roadmap: Reshaped component parity on Kobalte

Phase 1 reaches parity with Reshaped's components. Each component is built on its Kobalte primitive for behaviour and props; Reshaped supplies only the look (owner, 2026-12-02). The placeholders in `src/components/core/` that have a Reshaped counterpart carry a `TODO: Reshaped parity, phase 1.` comment with both links.

## Status

| ID   | Entry                                  | Status             | Where                       | Updated    |
| ---- | -------------------------------------- | ------------------ | --------------------------- | ---------- |
| RI-1 | Components with a Kobalte primitive    | taken (plan-00002) | `src/components/core/`      | 2026-12-02 |
| RI-2 | Components without a Kobalte primitive | parked             | `src/components/extra/`     | 2026-12-02 |
| RI-3 | Tabs scroll controls                   | parked             | `src/components/core/tabs/` | 2026-12-02 |

## Phase 1

### RI-1: components with a Kobalte primitive

- status: taken (plan-00002, after plan-00001 sets up Storybook) · updated 2026-12-02

Done: `button` (Reshaped Button), plus `View` and `Text` in `extra/`.

To do, Kobalte folder and its Reshaped counterpart: accordion, alert, badge, breadcrumbs, calendar, card, context-menu, divider, dropdown-menu, link, number-field, pagination, popover, select, skeleton, slider, switch, tabs, toast, toggle-button, tooltip (same names); checkbox (Checkbox, CheckboxGroup); collapsible (Expandable); combobox (Autocomplete); dialog (Modal, centred); drawer (Modal, side positions); file-field (FileUpload); image (Image, Avatar); otp-field (PinField); progress (ProgressBar); radio-group (Radio, RadioGroup); resizable (Resizable); text-field (TextField, TextArea); toggle-group (ToggleButtonGroup).

**First move:** `plans/plan-00002-reshaped-parity-components.md` phase 1, the dependency audit that fixes the build order.

### RI-2: components without a Kobalte primitive

- status: parked (unlock: the owner opens it) · updated 2026-12-02

Loader, LoaderText, ProgressIndicator, Table, Carousel, ScrollArea, Grid, Container, Hidden, HiddenVisually, Icon, IconToggle, FormControl. Each would be built in `src/components/extra/`.

Kobalte folders with no Reshaped counterpart stay unmarked: alert-dialog, the colour fields, date-field, date-picker, hover-card, menubar, meter, navigation-menu, rating, search, segmented-control, separator, statistic, steps, time-field.

### RI-3: Tabs scroll controls

- status: parked (unlock: the owner asks for Reshaped's scroller) · updated 2026-12-02

A `Tabs.List` wider than its container scrolls sideways with a hidden scrollbar (`plan-00002`, D36). Reshaped adds chevron buttons and an edge fade for the same case (`scrollable`); that is more code than parity needs now.
