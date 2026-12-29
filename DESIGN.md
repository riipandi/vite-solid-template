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
  sans: Allo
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

Allo sets all interface text and JetBrains Mono sets code. Text uses three groups of styles: title (`h1` to `h6`, semibold) for headings, label (medium) for UI text, and paragraph (regular) for running text, each from `xxsmall` to `large`. Letter spacing stays normal.

## Layout

Spacing uses a 4px unit. Pages are mobile first: the small layout is the default, and wider viewports from 660px, 900px, and 1280px add to it. The demo pages sit in a centred column up to 40rem wide.

## Elevation

The page uses the page background. Cards use the base elevation and raised cards the raised one with its shadow; popovers, menus, tooltips, and modals use the overlay one with its shadow. In dark mode shadows add a faint top highlight instead of a dark edge.

## Components

- **Button.** Solid, outline, and ghost variants in the five colour roles, plus `media` (on images) and `inherit` (takes the current text colour). Four sizes from small to xlarge, with optional start and end glyphs (Keyline Icons through `Icon`), an icon-only square form, a loading state that keeps the button's size and colours, rounded and raised forms, and a link form. Disabled buttons use the disabled tokens, never opacity.
- **View.** A layout box: direction, gap, alignment, padding, background, border, radius, and shadow from tokens, each settable per viewport.
- **Text.** Applies a text style, weight, colour, alignment, line clamping, balanced wrapping, tabular figures, or monospace. Title styles render as headings.
- **Icon.** Sizes and colours one glyph: a control size, a number of units, or a CSS length for the size, and a foreground colour token. It is hidden from assistive technology unless it has a label. Glyphs are Keyline Icons, imported one by one, so a page carries only the icons it uses.
- **Divider.** A line with an optional label at the start, centre, or end; horizontal or vertical, in two colours, inset by units, or blank so it overlays a border.
- **Skeleton.** A pulsing placeholder block with a width, a height, and a radius; the pulse stops under reduced motion.
- **Badge.** A short status in five colours and two variants (solid, faded), three sizes, optional rounded corners, start and end glyphs, and a dismiss button; with no content it is a dot.
- **Link.** An underlined or plain link in five colours with an optional leading glyph; a disabled link loses its underline and its href.
- **Image and Avatar.** Image keeps its box with a width, height, aspect ratio, radius, and fit, and swaps to a fallback when the picture fails. Avatar shows a picture, initials, or a glyph in a circle or a rounded square, in five colours and two variants.
- **Card.** A raised or flat box with padding, a radius, a hover wash when it is a link or a button, and a primary ring when selected; title, description, header action, and footer parts.
- **Alert.** A faded message box in five colours with a glyph, a title, actions, an inline layout, and a bleed that squares it off.
- **Progress.** A bar in five colours plus media, two sizes, with an indeterminate state.
- **Resizable.** Panels in a row or a column with draggable handles; the handle line is thin and always visible, or wider and shown only on hover, focus, or drag.
- **Text field.** An outline, faded, or headless box in four sizes that is as tall as a Button of the same size, with a label, a description, and an error message; start and end glyphs, slots, and text affixes; a critical border when invalid. The multiline form is a three-row text area that can grow with its text.
- **OTP field.** One square cell per character, as tall as a Button of its size, over a single transparent input that takes typing and paste; digits, letters, or both; the active cell and a blinking caret in primary.
- **File field.** A dashed drop zone that turns primary while a file is dragged over it, an outline Button to choose files, an inline form with no box, and a list of the chosen files with size and a remove button. A disabled field keeps the hint readable; the cursor and the dashed border show that the zone is off.
- **Checkbox and CheckboxGroup.** A box as tall as one line of its label, in three sizes: primary with a check when checked, a dash when indeterminate, a critical border when invalid, and the disabled tokens when off. The label, an optional description, and an error message sit beside it. A group shares one list of values, a name, a size, and an invalid or disabled state, in a column or a row.
- **Radio group.** The checkbox's box made round with a dot, in three sizes; the items line up in a column or a row, with a label, descriptions, and an error message. Arrow keys move and check.
- **Switch.** A pill with a sliding thumb in three sizes, primary when on; a checked switch that is disabled stays recognisably on at 40% strength. The pill can come after the label.
- **Slider.** A bar with a primary fill and one round thumb per value, so two values make a range, in three sizes; a value label (an inverted panel) rises above a thumb on hover, press, or keyboard focus. The label and the current value share a row above the bar.
- **Toggle button.** A Button that stays on or off: every Button variant, colour, and size, with a stronger fill when pressed.
- **Collapsible.** A ghost Button that opens and closes its content, which slides open and closed by height with a fade, and holds still under reduced motion.
- **Accordion.** Sections separated by hairlines; each title is a full-width row with a chevron at the end (or the start) that turns while the section is open. One section at a time, or several.
- **Tabs.** A row or a column of triggers in four looks: bordered and borderless underlines, pills, and raised pills; three sizes; the indicator slides to the selected trigger, the triggers can share the list's width, and a row wider than its container scrolls sideways under a thin scrollbar.
- **Breadcrumbs.** The path to the current page as links with chevron, text, or glyph separators in neutral or primary; the current page is plain text, and a long trail collapses behind a button.
- **Pagination.** Previous and next icon buttons around small page buttons, the current page a solid primary button, with ellipses on a long list.
- **Number field.** The text field's box with a stepper column at the end: an up and a down chevron, which become minus and plus buttons on a touch screen. Arrow keys step, Page keys take a larger step, Home and End jump to the limits; values format for the locale (currency, percent).
- **Toggle group.** Toggle buttons joined edge to edge in a row or a column, one pressed at a time or several, in the Button variants, colours, and sizes; the pressed one takes a stronger fill, and the group is one tab stop with the arrow keys moving between items.
- **Calendar.** A month grid with a rounded button for each day: today bold, the selection solid primary, a range as faded days between two primary ends, unavailable days struck through. One date, several, or a range; one month or more side by side; the first weekday, names, and direction follow the locale.
- **Popover.** A panel on the overlay surface that opens beside its trigger in twelve positions, scaling up from the trigger, with an optional title, description, and small close button. It is modal by default: focus moves in and returns, and the page behind it is inert.
- **Tooltip.** A short label in the other colour mode, opening after a short hover or at once on keyboard focus, never on touch; it closes on `Escape`, a click, or a scroll.
- **Dialog.** A centred window over a dimmed page that rises into place, 400px wide by default and never wider than the screen, scrolling inside itself when it is taller; focus stays inside, `Escape` or a press on the backdrop closes it, and the page behind does not scroll.
- **Drawer.** A panel that slides in from the end, start, top, or bottom edge, drags toward the edge to close, slides out again on close, and accepts snap points; it behaves as the dialog does.
- **Toast.** A message that appears at one of six places of the window and goes by itself: a neutral panel or a solid role colour with a glyph, a title, a message, actions, and a close button. The newest is nearest the edge, a swipe toward the edge dismisses it, and screen readers hear it.
- **Dropdown menu.** A panel on the overlay surface that opens below its trigger and scales up from it, holding rows with an optional glyph, a shortcut at the end, and a critical colour for a destructive action; checkbox and radio rows with a check in a slot reserved at the start (a checked row is marked by its check alone, so several checked rows do not all look highlighted), groups with a small label, hairline separators, and sub-menus that open beside their row. It comes in three row sizes. The arrow keys, Home, End, and typing move between rows, `Enter` or `Space` picks, `Escape` closes every open menu, and the left arrow closes only a sub-menu. It is modal: the page behind is inert.
- **Context menu.** The dropdown menu's panel and rows, opened at the pointer by a right click or a long press on the area it wraps.
- **Select.** A button in the text field's box that shows the chosen option's text, or the placeholder in the faded colour, with a vertical chevron; it opens a list as wide as the box, never wider than the screen, whose rows are the menu's, with a check at the end of the chosen one and a hairline between groups. Several options may be chosen, the trigger then lists them. It comes in four sizes and the outline, faded, and headless variants, with a label, description, and error message.
- **Combobox.** A text field with a button at its end that filters a list of options as you type, in the select's panel; the arrows move the highlight while focus stays in the input, `Enter` picks, `Escape` closes, and a live region announces how many options match.
- **Theme toggle.** A ghost icon button that cycles system, dark, and light mode.

Components built on Kobalte take their keyboard, focus, and ARIA behaviour from it; their look follows the Reshaped component of the same role.

## Credits

The structure and component looks follow [Reshaped](https://reshaped.so). Icons are [Keyline Icons](https://keylineicons.com), released under the MIT licence.
