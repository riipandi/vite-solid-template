# Design System

This document defines the colours, spacing, type, shadows and motion that
every screen and component is built from, and the rules for using them.
Designers and developers share it, so a name used here means the same value
in a design file and in the interface.

Every value is a token, a named value such as `background/page` or `unit/x4`.
Choose a token by the job it does: secondary text uses
`foreground/neutral-faded` whatever grey that resolves to. Components use
tokens only, never raw hex values, so changing a token changes every screen
that uses it.

The system has a light and a dark mode. Colour and shadow tokens hold one
value per mode; every other token has a single value. There is no separate
palette layer: each colour token holds its hex values directly.

## Naming

Token names are lowercase and read from general to specific, e.g.
`background/primary-faded`. Size scales use `xxsmall`, `xsmall`, `small`,
`medium`, `large`, `xlarge` and `xxlarge`, without hyphens. Spacing uses
units: `x1` is one 4px unit, `x4` is 16px.

## Colour

Colours are named by role, so a screen keeps its meaning when a value or the
mode changes. There are five roles: `neutral` for everyday interface,
`primary` for the main action, and `critical`, `warning` and `positive` for
status. Each role has the same set of variants:

| Variant                               | Use                                          |
| ------------------------------------- | -------------------------------------------- |
| `background/<role>`                   | Solid fill, e.g. a primary button            |
| `background/<role>-faded`             | Subtle tinted fill, e.g. a badge or alert    |
| `background/<role>-highlighted`       | Hover and pressed state of the solid fill    |
| `background/<role>-highlighted-faded` | Hover and pressed state of the faded fill    |
| `border/<role>`                       | Border on the solid fill or a strong outline |
| `border/<role>-faded`                 | Border on the faded fill                     |
| `foreground/<role>`                   | Coloured text and icons on the page          |
| `on-background/<role>`                | Text and icons on the solid fill             |

### background

Fills for surfaces and controls. `page` is the canvas behind everything.
`elevation-base`, `elevation-raised` and `elevation-overlay` are cards,
popovers and modals, from lowest to highest. `disabled` fills a control that
cannot be used.

| Token                                   | Light     | Dark      |
| --------------------------------------- | --------- | --------- |
| `background/neutral`                    | `#DAD6CD` | `#535250` |
| `background/neutral-faded`              | `#EFEBE2` | `#3B3A38` |
| `background/neutral-highlighted`        | `#C1BDB5` | `#6D6C69` |
| `background/neutral-highlighted-faded`  | `#DAD6CD` | `#535250` |
| `background/primary`                    | `#3A4FD1` | `#3A4FD1` |
| `background/primary-faded`              | `#F4F7FF` | `#10175F` |
| `background/primary-highlighted`        | `#3245AC` | `#3245AC` |
| `background/primary-highlighted-faded`  | `#E4EBFE` | `#202E84` |
| `background/critical`                   | `#C23B3B` | `#C23B3B` |
| `background/critical-faded`             | `#FEF4F3` | `#4A0107` |
| `background/critical-highlighted`       | `#912727` | `#912727` |
| `background/critical-highlighted-faded` | `#FFE4E1` | `#6D1216` |
| `background/warning`                    | `#E0A23A` | `#E0A23A` |
| `background/warning-faded`              | `#FFF5E8` | `#332001` |
| `background/warning-highlighted`        | `#E5B46C` | `#E5B46C` |
| `background/warning-highlighted-faded`  | `#FFE7C7` | `#503400` |
| `background/positive`                   | `#5B7457` | `#5B7457` |
| `background/positive-faded`             | `#EBFDE8` | `#1A2818` |
| `background/positive-highlighted`       | `#445941` | `#445941` |
| `background/positive-highlighted-faded` | `#DEF2DB` | `#2E402C` |
| `background/disabled`                   | `#D9D7D2` | `#3B3A38` |
| `background/disabled-faded`             | `#EDEBE6` | `#1F1E1C` |
| `background/page`                       | `#F3F1EC` | `#1F1E1C` |
| `background/page-faded`                 | `#EDEBE6` | `#3B3A38` |
| `background/elevation-base`             | `#FFFFFF` | `#252420` |
| `background/elevation-raised`           | `#FFFFFF` | `#27241D` |
| `background/elevation-overlay`          | `#FFFFFF` | `#3B3A38` |

### border

Borders, dividers and outlines. `neutral-faded` is the divider colour, and
`neutral` is the stronger edge of outlined controls.

| Token                   | Light     | Dark      |
| ----------------------- | --------- | --------- |
| `border/neutral`        | `#C1BDB5` | `#6D6C69` |
| `border/neutral-faded`  | `#DAD6CD` | `#535250` |
| `border/primary`        | `#3A4FD1` | `#3A4FD1` |
| `border/primary-faded`  | `#C9D6FE` | `#202E84` |
| `border/critical`       | `#C23B3B` | `#C23B3B` |
| `border/critical-faded` | `#FFC8C3` | `#6D1216` |
| `border/warning`        | `#E0A23A` | `#E0A23A` |
| `border/warning-faded`  | `#FCD090` | `#503400` |
| `border/positive`       | `#5B7457` | `#5B7457` |
| `border/positive-faded` | `#CADFC6` | `#2E402C` |
| `border/disabled`       | `#D9D7D2` | `#535250` |

### foreground

Text and icons on the page and on faded fills. `neutral` is body text,
`neutral-faded` is secondary text, and the coloured roles mark links and
status.

| Token                      | Light     | Dark      |
| -------------------------- | --------- | --------- |
| `foreground/neutral`       | `#1F1E1C` | `#F3F1EC` |
| `foreground/neutral-faded` | `#4F5359` | `#B9BEC6` |
| `foreground/primary`       | `#3A4FD1` | `#A5BBFF` |
| `foreground/critical`      | `#C23B3B` | `#FFA099` |
| `foreground/warning`       | `#6F4A03` | `#E5B46C` |
| `foreground/positive`      | `#445941` | `#AEC5AB` |
| `foreground/disabled`      | `#9DA2A9` | `#6B6F76` |

### on-background

Text and icons on a solid `background/<role>` fill. Each value keeps
contrast on its fill: white on the darker fills, near-black on the lighter
ones.

| Token                    | Light     | Dark      |
| ------------------------ | --------- | --------- |
| `on-background/neutral`  | `#1F1E1C` | `#F3F1EC` |
| `on-background/primary`  | `#FFFFFF` | `#FFFFFF` |
| `on-background/critical` | `#FFFFFF` | `#FFFFFF` |
| `on-background/warning`  | `#1F1E1C` | `#1F1E1C` |
| `on-background/positive` | `#FFFFFF` | `#FFFFFF` |
| `on-background/brand`    | `#1F1E1C` | `#1F1E1C` |

### Brand, white and black

Fixed colours outside the roles, with the same value in both modes.

| Token   | Light     | Dark      | Use                                      |
| ------- | --------- | --------- | ---------------------------------------- |
| `brand` | `#E2664B` | `#E2664B` | Brand identity (logo, marketing accents) |
| `white` | `#FFFFFF` | `#FFFFFF` | Pure white                               |
| `black` | `#000000` | `#000000` | Pure black, shadow colour                |

## Unit

Spacing and sizing use a 4px base unit, so gaps, padding and control
heights share one grid. `x0_5` and `x1_5` are half steps.

| Token       | Value |
| ----------- | ----- |
| `unit/x0_5` | 2px   |
| `unit/x1`   | 4px   |
| `unit/x1_5` | 6px   |
| `unit/x2`   | 8px   |
| `unit/x3`   | 12px  |
| `unit/x4`   | 16px  |
| `unit/x5`   | 20px  |
| `unit/x6`   | 24px  |
| `unit/x7`   | 28px  |
| `unit/x8`   | 32px  |
| `unit/x9`   | 36px  |
| `unit/x10`  | 40px  |

## Radius

Corner rounding. Buttons use `small` at the small size and `medium` at the
others. `circular` rounds a pill or an avatar fully.

| Token             | Value  |
| ----------------- | ------ |
| `radius/small`    | 4px    |
| `radius/medium`   | 6px    |
| `radius/large`    | 10px   |
| `radius/circular` | 9999px |

## Stroke

Line widths for edges and the focus outline.

| Token          | Value | Use                                |
| -------------- | ----- | ---------------------------------- |
| `stroke/thin`  | 1px   | Borders and rings                  |
| `stroke/focus` | 1.5px | Focus outline width and its offset |

## Icon size

An icon beside a label takes its size from the control, so it scales with
the text.

| Control size | Icon |
| ------------ | ---- |
| `small`      | 14px |
| `medium`     | 16px |
| `large`      | 20px |
| `xlarge`     | 24px |

## Typography

Geom sets all interface text and JetBrains Mono sets code. Text takes one of the title,
label or paragraph styles below instead of a free size.

### Font family

`title` and `body` are separate tokens, so headings can take a different family without touching body text.

| Token                   | Value                                                            |
| ----------------------- | ---------------------------------------------------------------- |
| `font-family/title`     | Geom, ui-sans-serif, system-ui, sans-serif                       |
| `font-family/body`      | Geom, ui-sans-serif, system-ui, sans-serif                       |
| `font-family/monospace` | 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace |

### Font weight

The text styles use `regular`, `medium` and `semibold`.

| Token                   | Value |
| ----------------------- | ----- |
| `font-weight/regular`   | 400   |
| `font-weight/medium`    | 500   |
| `font-weight/semibold`  | 600   |
| `font-weight/bold`      | 700   |
| `font-weight/extrabold` | 800   |
| `font-weight/black`     | 900   |

### Text styles

A style fixes weight, size and line height together. A spec reads as weight,
then size/line-height in px. Letter spacing is `normal` in every style.

#### Title

Headings, from page titles (`h1`) down to small section headings (`h6`).

| Style      | Spec           |
| ---------- | -------------- |
| `title/h1` | Semibold 40/44 |
| `title/h2` | Semibold 32/36 |
| `title/h3` | Semibold 28/32 |
| `title/h4` | Semibold 24/32 |
| `title/h5` | Semibold 20/28 |
| `title/h6` | Semibold 18/24 |

#### Label

Short, single-line UI text: buttons, inputs, navigation and tags. Same sizes
as Paragraph in medium weight.

| Style           | Spec         |
| --------------- | ------------ |
| `label/xxsmall` | Medium 10/12 |
| `label/xsmall`  | Medium 12/16 |
| `label/small`   | Medium 14/20 |
| `label/medium`  | Medium 16/24 |
| `label/large`   | Medium 18/24 |

#### Paragraph

Running text that wraps over several lines. `medium` is the page body size.

| Style               | Spec          |
| ------------------- | ------------- |
| `paragraph/xxsmall` | Regular 10/12 |
| `paragraph/xsmall`  | Regular 12/16 |
| `paragraph/small`   | Regular 14/20 |
| `paragraph/medium`  | Regular 16/24 |
| `paragraph/large`   | Regular 18/24 |

## Shadow

Shadows go with the elevation backgrounds: `outline` for flat surfaces,
`raised` for cards and popovers, `overlay` for modals. The `-intense` variant
doubles the opacity. Dark mode uses a white top highlight instead of a dark
edge.

| Token                    | Light                                                                                 | Dark                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `shadow/outline`         | 0px 1px 2px -0.5px black 6%; 0px 2px 3px -1px black 6%                                | 0px -1px 2px -0.5px white 6%; 0px -1px 3px -1px white 5%                              |
| `shadow/outline-intense` | 0px 1px 2px -0.5px black 12%; 0px 2px 3px -1px black 12%                              | 0px -1px 2px -0.5px white 12%; 0px -1px 3px -1px white 10%                            |
| `shadow/raised`          | 0px 8px 12px -4px black 8%; 0px 1px 2px 0px black 10%                                 | 0px 8px 12px -4px black 8%; 0px -1.5px 2px -1px white 10%                             |
| `shadow/raised-intense`  | 0px 8px 12px -4px black 16%; 0px 1px 2px 0px black 20%                                | 0px 8px 12px -4px black 16%; 0px -1.5px 2px -1px white 20%                            |
| `shadow/overlay`         | 0px 16px 24px -4px black 6%; 0px 8px 12px -4px black 6%; 0px 4px 6px -2px black 6%    | 0px 16px 24px -4px black 6%; 0px 8px 12px -4px black 6%; 0px 8px 6px -4px black 6%    |
| `shadow/overlay-intense` | 0px 16px 24px -4px black 12%; 0px 8px 12px -4px black 12%; 0px 4px 6px -2px black 12% | 0px 16px 24px -4px black 12%; 0px 8px 12px -4px black 12%; 0px 8px 6px -4px black 12% |

## Motion

Durations and easing curves for transitions. Hover and press transitions
use `duration/fast` with `easing/standard`.

| Token               | Value                      | Use                             |
| ------------------- | -------------------------- | ------------------------------- |
| `duration/rapid`    | 100ms                      |                                 |
| `duration/fast`     | 150ms                      |                                 |
| `duration/medium`   | 250ms                      |                                 |
| `duration/slow`     | 400ms                      |                                 |
| `easing/standard`   | cubic-bezier(0.2, 0, 0, 1) | Persistent and in-place changes |
| `easing/accelerate` | cubic-bezier(0.4, 0, 1, 1) | Exit, moving away               |
| `easing/decelerate` | cubic-bezier(0, 0, 0.2, 1) | Enter, appearing                |

## Viewport

Breakpoints for responsive layout. Styles are written mobile first: the
`small` layout is the default, and each larger viewport overrides it from
its minimum width.

| Token             | Min width |
| ----------------- | --------- |
| `viewport/small`  | 0         |
| `viewport/medium` | 660px     |
| `viewport/large`  | 900px     |
| `viewport/xlarge` | 1280px    |

## Z-index

Stacking order for overlapping layers. Name the layer instead of writing a
number, so overlaps stay in a known order.

| Token              | Value |
| ------------------ | ----- |
| `z-index/relative` | 10    |
| `z-index/absolute` | 100   |
| `z-index/fixed`    | 200   |

## Rules

### Colour

- Primary appears only on primary actions, links, selection and the focus ring.
- The focus ring is a `stroke/focus` (1.5px) `border/primary` outline with a
  `stroke/focus` offset.
- Brand is for brand identity only, never for actions or status.
- Neutral and status colours never change with the brand.

### Contrast

- Text 4.5:1; icons and borders 3:1 (WCAG 2.2 AA).
- Text on a solid fill uses `on-background/<role>`. Coloured text on the
  page uses `foreground/<role>`.
- Status never relies on colour alone: always add an icon or a label.

### Elevation

- The page uses `background/page`.
- Cards use `background/elevation-base`; popovers and menus use
  `background/elevation-raised` with `shadow/raised`; modals use
  `background/elevation-overlay` with `shadow/overlay`.

### Type

- Headings use Title, UI text uses Label, running text uses Paragraph.
- Never change a text style's size, line height or tracking by hand.

### Layers

- Names are lowercase with hyphens: `search-field`, `task-card`.
- Icons keep their library name: `lucide/search`.
- Frames without a shadow never clip content.

## Attribution

The token structure, colour roles, units, text style metrics, shadows and
component APIs are based on [Reshaped](https://reshaped.so).
