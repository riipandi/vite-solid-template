# Design System

The structure follows [Reshaped](https://reshaped.so): colour tokens named by
role, and theme tokens for unit, radius, stroke, typography, shadow, motion,
viewport and z-index.

## Guide

- **Colour tokens** name every colour by its role and hold a hex value for
  light and dark mode. There is no separate palette layer.
- **Theme tokens** (unit, radius, stroke, typography, motion, viewport,
  z-index) are the same in both modes. Shadows change with the mode, like
  colours.
- **Components** use tokens only, never raw hex values.

### Naming

Size scales use `xxsmall`, `xsmall`, `small`, `medium`, `large`, `xlarge`,
`xxlarge`, lowercase without hyphens. Spacing uses Reshaped units: `x1` is one
4px unit, `x4` is 16px.

## Colour

Every colour is named by its role. Hues: `neutral`, `primary`, `critical`,
`warning`, `positive`.
Each hue has the same set of variants:

| Variant                              | Use                                          |
| ------------------------------------ | -------------------------------------------- |
| `background/<hue>`                   | Solid fill, e.g. a primary button            |
| `background/<hue>-faded`             | Subtle tinted fill, e.g. a badge or alert    |
| `background/<hue>-highlighted`       | Hover and pressed state of the solid fill    |
| `background/<hue>-highlighted-faded` | Hover and pressed state of the faded fill    |
| `border/<hue>`                       | Border on the solid fill or a strong outline |
| `border/<hue>-faded`                 | Border on the faded fill                     |
| `foreground/<hue>`                   | Coloured text and icons on the page          |
| `on-background/<hue>`                | Text and icons on the solid fill             |

### background

Fills. `page` is the canvas; `elevation-base`, `elevation-raised` and
`elevation-overlay` are cards, popovers and modals.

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

Borders and dividers.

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

Text and icons on the page. `neutral-faded` is secondary text.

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

Text and icons on a solid `background/<hue>` fill.

| Token                    | Light     | Dark      |
| ------------------------ | --------- | --------- |
| `on-background/neutral`  | `#1F1E1C` | `#F3F1EC` |
| `on-background/primary`  | `#FFFFFF` | `#FFFFFF` |
| `on-background/critical` | `#FFFFFF` | `#FFFFFF` |
| `on-background/warning`  | `#1F1E1C` | `#1F1E1C` |
| `on-background/positive` | `#FFFFFF` | `#FFFFFF` |
| `on-background/brand`    | `#1F1E1C` | `#1F1E1C` |

### Brand, white and black

| Token   | Light     | Dark      | Use                                      |
| ------- | --------- | --------- | ---------------------------------------- |
| `brand` | `#E2664B` | `#E2664B` | Brand identity (logo, marketing accents) |
| `white` | `#FFFFFF` | `#FFFFFF` | Pure white                               |
| `black` | `#000000` | `#000000` | Pure black, shadow colour                |

## Unit

Spacing and sizing use a 4px base unit.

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

| Token             | Value  |
| ----------------- | ------ |
| `radius/small`    | 4px    |
| `radius/medium`   | 6px    |
| `radius/large`    | 10px   |
| `radius/circular` | 9999px |

## Stroke

| Token          | Value | Use                                |
| -------------- | ----- | ---------------------------------- |
| `stroke/thin`  | 1px   | Borders and rings                  |
| `stroke/focus` | 1.5px | Focus outline width and its offset |

## Icon size

Icons beside a label follow the control size.

| Control size | Icon |
| ------------ | ---- |
| `small`      | 14px |
| `medium`     | 16px |
| `large`      | 20px |
| `xlarge`     | 24px |

## Typography

Geom only; companies can't change the font. Code uses JetBrains Mono.

### Font family

| Token                   | Value                                                            |
| ----------------------- | ---------------------------------------------------------------- |
| `font-family/title`     | Geom, ui-sans-serif, system-ui, sans-serif                       |
| `font-family/body`      | Geom, ui-sans-serif, system-ui, sans-serif                       |
| `font-family/monospace` | 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace |

### Font weight

| Token                   | Value |
| ----------------------- | ----- |
| `font-weight/regular`   | 400   |
| `font-weight/medium`    | 500   |
| `font-weight/semibold`  | 600   |
| `font-weight/bold`      | 700   |
| `font-weight/extrabold` | 800   |
| `font-weight/black`     | 900   |

### Text styles

Names follow this design system; sizes, line heights and weights follow
Reshaped. Values are weight and size/line-height in px. Letter spacing is
`normal` for every style.

#### Title

Headings, from Reshaped's featured styles.

| Style      | Spec           | Reshaped   |
| ---------- | -------------- | ---------- |
| `title/h1` | Semibold 40/44 | featured-1 |
| `title/h2` | Semibold 32/36 | featured-2 |
| `title/h3` | Semibold 28/32 | featured-3 |
| `title/h4` | Semibold 24/32 | featured-4 |
| `title/h5` | Semibold 20/28 | featured-5 |
| `title/h6` | Semibold 18/24 | featured-6 |

#### Label

UI text: buttons, inputs, navigation, tags. Same sizes as Paragraph in medium
weight.

| Style           | Spec         | Reshaped           |
| --------------- | ------------ | ------------------ |
| `label/xxsmall` | Medium 10/12 | caption-2          |
| `label/xsmall`  | Medium 12/16 | caption-1          |
| `label/small`   | Medium 14/20 | body-2             |
| `label/medium`  | Medium 16/24 | body-1             |
| `label/large`   | Medium 18/24 | featured-6 metrics |

#### Paragraph

Running text.

| Style               | Spec          | Reshaped           |
| ------------------- | ------------- | ------------------ |
| `paragraph/xxsmall` | Regular 10/12 | caption-2          |
| `paragraph/xsmall`  | Regular 12/16 | caption-1          |
| `paragraph/small`   | Regular 14/20 | body-2             |
| `paragraph/medium`  | Regular 16/24 | body-1             |
| `paragraph/large`   | Regular 18/24 | featured-6 metrics |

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

| Token             | Min width |
| ----------------- | --------- |
| `viewport/small`  | 0         |
| `viewport/medium` | 660px     |
| `viewport/large`  | 900px     |
| `viewport/xlarge` | 1280px    |

## Z-index

| Token              | Value |
| ------------------ | ----- |
| `z-index/relative` | 10    |
| `z-index/absolute` | 100   |
| `z-index/fixed`    | 200   |

## Rules

What every screen follows.

### Colour

- Components use colour tokens, never raw hex values.
- Primary appears only on primary actions, links, selection and the focus ring.
- The focus ring is a `stroke/focus` (1.5px) `border/primary` outline with a
  `stroke/focus` offset.
- Brand is for brand identity only, never for actions or status.
- Neutral and status colours never change with the brand.

### Contrast

- Text 4.5:1; icons and borders 3:1 (WCAG 2.2 AA).
- Text on a solid fill uses `on-background/<hue>`; coloured text on the page uses
  `foreground/<hue>`.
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
