---
name: vite-solid-template
description: A quiet, warm interface. Paper-toned pages, one indigo for action, and colour used for meaning.
colors:
  light:
    page: '#F3F1EC'
    surface: '#FFFFFF'
    text: '#1F1E1C'
    text-muted: '#4F5359'
    border: '#C1BDB5'
    divider: '#DAD6CD'
    primary: '#3A4FD1'
    critical: '#C23B3B'
    warning: '#E0A23A'
    positive: '#5B7457'
    brand: '#E2664B'
  dark:
    page: '#1F1E1C'
    surface: '#252420'
    text: '#F3F1EC'
    text-muted: '#B9BEC6'
    border: '#6D6C69'
    divider: '#535250'
    primary: '#3A4FD1'
    critical: '#C23B3B'
    warning: '#E0A23A'
    positive: '#5B7457'
    brand: '#E2664B'
typography:
  sans: Geom
  mono: JetBrains Mono
layout:
  unit: 4px
  viewports: [0, 660px, 900px, 1280px]
---

# Design System: vite-solid-template

## Overview

This file describes the interface as it is. If the app and this file disagree, this file is wrong and gets fixed. Every token, with its light and dark value, is listed on the Design System page in Storybook (`.storybook/stories/design-system.mdx`); this file covers the look and the components.

The interface is quiet: a paper-toned page, white cards, near-black text, and one indigo for the main action, links, and focus. Colour carries meaning (action, status), not decoration.

## Colors

The frontmatter lists the main roles for each mode; the full set has background, border, foreground, and on-background tokens for the `neutral`, `primary`, `critical`, `warning`, and `positive` roles.

### Named Rules

- Any colour outside the tokens is a bug.
- Primary marks primary actions, links, selection, and the focus ring, nothing else.
- Brand (coral) is for brand identity only, never for actions or status.
- Status pairs its colour with an icon or a label.

## Typography

Geom sets all interface text and JetBrains Mono sets code. Text uses three groups of styles: title (`h1` to `h6`, semibold) for headings, label (medium) for UI text, and paragraph (regular) for running text, each from `xxsmall` to `large`. Letter spacing stays normal.

## Layout

Spacing uses a 4px unit. Pages are mobile first: the small layout is the default, and wider viewports from 660px, 900px, and 1280px add to it. The demo pages sit in a centred column up to 40rem wide.

## Elevation

The page uses the page background. Cards use the base elevation; popovers and menus the raised one with its shadow; modals the overlay one with its shadow. In dark mode shadows add a faint top highlight instead of a dark edge.

## Components

- **Button.** Solid, outline, and ghost variants in the five colour roles, plus `media` (on images) and `inherit` (takes the current text colour). Four sizes from small to xlarge, with optional start and end icons, an icon-only square form, a loading state that keeps the button's size and colours, rounded and raised forms, and a link form. Disabled buttons use the disabled tokens, never opacity.
- **View.** A layout box: direction, gap, alignment, padding, background, border, radius, and shadow from tokens, each settable per viewport.
- **Text.** Applies a text style, weight, colour, alignment, line clamping, balanced wrapping, tabular figures, or monospace. Title styles render as headings.
- **Icon.** Sizes and colours one glyph: a control size, a number of units, or a CSS length for the size, and a foreground colour token. It is hidden from assistive technology unless it has a label. Glyphs are Keyline Icons, imported one by one, so a page carries only the icons it uses.
- **Theme toggle.** A ghost icon button that cycles system, dark, and light mode.

Components built on Kobalte take their keyboard, focus, and ARIA behaviour from it; their look follows the Reshaped component of the same role.

## Credits

The structure and component looks follow [Reshaped](https://reshaped.so). Icons are [Keyline Icons](https://keylineicons.com), released under the MIT licence.
