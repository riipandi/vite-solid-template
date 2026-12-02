# Product

<!-- impeccable:product-schema 1 -->

## Platform

web. A single-page app built with Vite. The build is a static site; server rendering is one flag away in `vite.config.ts`.

## Stack

Solid 2.0 with `@solidjs/router` and file-system routes, Vanilla Extract for styles, Kobalte for accessible primitives, TypeScript, and Vitest in a real Chromium page.

## Users

Developers who start a new Solid 2 app and want routing, a design system, accessible components, light and dark mode, and tests already wired up.

## Product Purpose

A starting point that is ready to build on and quick to strip. The demo pages show each piece once and keep their styles in one file, so a new app can delete them in a minute.

Success: a developer clones the template, deletes the demo, and builds their first screen from the existing tokens and components without adding a styling library.

## Positioning

Solid 2 first, with no 1.x patterns. Typed, zero-runtime styles. Components that take their behaviour from Kobalte and their look from a Reshaped-based design system.

## Operating Context

Cloned or generated as the base of a new app, then edited by developers and AI agents together. `AGENTS.md` and `.agents/` carry the rules agents follow.

## Capabilities and Constraints

- File-system routes with a layout route and a 404 catch-all.
- Design tokens for colour, spacing, radius, stroke, type, shadow, motion, viewports, and z-index, with light and dark values where they differ.
- Light, dark, and system colour modes, chosen before first paint and kept in a cookie.
- Components: Button (on Kobalte), View for layout, and Text for type. The other Kobalte components are placeholders.
- Tests in headless Chromium through Vitest browser mode, and Storybook stories that run as tests.
- Not built yet: most components, end-to-end tests, and a licence.

## Brand Commitments

- Name: `vite-solid-template`.
- Voice: plain, short, technical, no hype.

## Evidence on Hand

- No users, measurements, or screenshots exist yet. Do not invent any.

## Product Principles

1. Tokens, not values. Every colour, size, and text style comes from the design system, so a change in one place reaches every screen.
2. Borrow behaviour, own the look. Kobalte handles keyboard, focus, and ARIA; the design system decides how it looks.
3. Easy to strip. Demo code stays in its own files and never leaks into the system.
4. Test in a real browser. Styles and events are checked in Chromium, not in a simulated DOM.

## Accessibility & Inclusion

Text meets WCAG 2.2 AA contrast in both modes; icons and borders meet 3:1. Components inherit Kobalte's keyboard and screen reader support. Status never relies on colour alone. Smooth scrolling and motion respect `prefers-reduced-motion`.

## Roadmap

Next: the Reshaped components on Kobalte primitives, starting with the form controls.
