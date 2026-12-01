# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- A design system on Vanilla Extract, based on Reshaped's structure: colour roles with light and dark values, 4px units, radius, stroke, fonts, title, label, and paragraph text styles, shadows, motion, viewports, and z-index.
- Light, dark, and system colour modes, chosen before first paint and kept in a cookie, with a toggle in the header.
- A Button on Kobalte with solid, outline, and ghost variants, five colour roles plus media and inherit, four sizes, icons, an icon-only form, loading, rounded, raised, and link forms.
- View, a layout component with token-based spacing, alignment, colour, and per-viewport values.
- Text, a component for text styles with weight, colour, alignment, line clamping, and balanced wrapping. View and Text take an `as` prop that types the element's own props.
- The Geom and JetBrains Mono fonts.
- The design system reference in `docs/design-system.md`.
- Agent workflow: `AGENTS.md`, agent docs and skills in `.agents/`, and Claude Code settings and project agents in `.claude/`.

### Changed

- Styles use Vanilla Extract instead of StyleX.
- The demo pages are rebuilt on View, Text, and Button, with their styles in one file that is easy to delete.
