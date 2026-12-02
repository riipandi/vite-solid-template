# Vite Solid Template

A starting point for a Solid 2.0 app on Vite: file-system routes, a design system on Vanilla Extract, accessible components on Kobalte, light and dark mode, and tests that run in a real browser.

The demo pages show each piece once and keep their styles in `src/styles/demo.css.ts`, so a new app can delete them and start from the tokens and components that remain.

## Features

- **Solid 2.0** with `@solidjs/router` and file-system routes, including a layout route and a 404 catch-all.
- **Design system** on Vanilla Extract, based on [Reshaped](https://reshaped.so)'s structure: colour roles with light and dark values, 4px units, radius, type, shadows, motion, and viewports. Every token is listed on the Design System page in Storybook ([`.storybook/stories/design-system.mdx`](.storybook/stories/design-system.mdx)).
- **Components** that take their behaviour from [Kobalte](https://kobalte.dev): Button, Divider, Skeleton, Badge, Link, Image and Avatar, Card, Alert, Progress, Resizable, TextField with its text area, OtpField, FileField, Checkbox and CheckboxGroup, RadioGroup, Switch, Slider, ToggleButton, Collapsible, Accordion, Tabs, Breadcrumbs, Pagination, NumberField, ToggleGroup, Calendar, Popover, Tooltip, Dialog, Drawer, Toast, DropdownMenu, ContextMenu, Select, and Combobox, plus View for layout, Text for type, and Icon for glyphs. Each one has stories and tests. The Kobalte components with no Reshaped counterpart are placeholders.
- **Colour modes**: light, dark, or system, chosen before first paint and kept in a cookie.
- **Tests in Chromium** through Vitest browser mode, with Solid's reactivity diagnostics.
- **Storybook** for the components, with a light, dark, and system toolbar. Every story also runs as a test and passes an accessibility check.
- **Static build** by default: `pnpm build` emits a static site to `dist/client`. Server rendering is the `ssr` flag in `vite.config.ts`.

## Quick start

You need Node 24.21 or newer and pnpm 12.

```sh
pnpm install
pnpm e2e-install   # install Chromium for the tests, once per machine
pnpm dev           # http://localhost:3000
```

## Scripts

| Command                | What it does                                                                         |
| ---------------------- | ------------------------------------------------------------------------------------ |
| `pnpm dev`             | Runs the app in development mode on port 3000.                                       |
| `pnpm build`           | Type-checks, then builds the static site to `dist/client`.                           |
| `pnpm start`           | Serves the production build locally.                                                 |
| `pnpm run deploy`      | Deploys `dist/client` to Cloudflare Workers with Wrangler (`wrangler.jsonc`).        |
| `pnpm test`            | Runs the unit tests and every story in headless Chromium.                            |
| `pnpm storybook`       | Runs Storybook on port 6006.                                                         |
| `pnpm storybook:build` | Builds the static Storybook to `dist/storybook`.                                     |
| `pnpm typecheck`       | Checks types.                                                                        |
| `pnpm check`           | Checks formatting (oxfmt) and lint (oxlint); `pnpm format` and `pnpm lint` fix them. |

## Project structure

| Path                    | What lives there                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------- |
| `src/routes/`           | Pages, one file per route.                                                            |
| `src/components/core/`  | Components on Kobalte primitives.                                                     |
| `src/components/extra/` | View, Text, and Icon, which have no Kobalte primitive.                                |
| `src/components/theme/` | The colour mode provider, script, and toggle.                                         |
| `src/styles/`           | Design tokens, global styles, and the demo stylesheet.                                |
| `.storybook/`           | Storybook configuration and its catalog pages, including the design system reference. |

Start a new app by deleting the demo routes and `src/styles/demo.css.ts`, then replacing the header in `src/App.tsx`.

## Documentation

- [Design System](.storybook/stories/design-system.mdx): every token and the rules for using them, a page in Storybook.
- [DESIGN.md](DESIGN.md): the look and the components.
- [PRODUCT.md](PRODUCT.md): purpose, users, and principles.
- [CONTRIBUTING.md](CONTRIBUTING.md): setup and pull requests.
- [CHANGELOG.md](CHANGELOG.md): notable changes.
- [AGENTS.md](AGENTS.md): rules for AI agents working in this repository.

## Deployment

The repository deploys to Cloudflare Workers as static assets: `wrangler.jsonc` serves `dist/client` and answers unknown paths with `index.html`, so client routes work on reload. In Workers Builds, set the build command to `pnpm run build` and the deploy command to `pnpm run deploy`. Any other static host works too: deploy the `dist/client` folder. There is no server and no `start` step in production; a host that runs `npm start` after the build needs its static product, or server rendering turned on in `vite.config.ts`.

## Credits

The design system's structure and component looks are based on [Reshaped](https://reshaped.so). Component behaviour comes from [Kobalte](https://kobalte.dev). Icons are [Keyline Icons](https://keylineicons.com) (MIT), compiled to Solid components at build time with [unplugin-icons](https://github.com/unplugin/unplugin-icons). This project was created with the [Solid CLI](https://github.com/solidjs-community/solid-cli).
