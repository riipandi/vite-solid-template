# Rules

updated: 2026-12-02T14:30:00+07:00

The cross-area rules behind `AGENTS.md`. Solid code contracts: `solid.md`. Styling contracts: `styling.md`. Reasoning and decisions: `architecture.md`. Read the section a change touches before touching it.

## Reference

- **Library source.** Read a library's API from the version in `pnpm-lock.yaml`, in `node_modules`. Its source wins over docs, READMEs, and examples. Solid ships its own references as skills (`.agents/skills/solid-2.0`, `solid-2.0-cheatsheet`, `reactivity-diagnostics`).
- **Design reference.** Reshaped (<https://reshaped.so>) is the reference for token structure, component looks, and visual props; Kobalte is the reference for behaviour, accessibility, and state (`styling.md`). The source checked out for the token work lives outside the repo.

## Where a fact lives

| A change that lands…                          | updates                                                                                                      |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| A Solid contract or trap                      | `solid.md`                                                                                                   |
| A styling, token, or Kobalte contract         | `styling.md`                                                                                                 |
| A contract or trap across areas               | this file                                                                                                    |
| A decision or its rejected alternatives       | `architecture.md`                                                                                            |
| A path, tool, or command                      | `shape.md`                                                                                                   |
| A story rule or a story gate                  | this file ("Stories")                                                                                        |
| A dependency approved                         | this file ("Dependencies")                                                                                   |
| A new or moved agent document                 | `index.md`                                                                                                   |
| A token value, a text style, or a design rule | `.storybook/stories/design-system.mdx` and `DESIGN.md`                                                       |
| A component's look or props                   | `DESIGN.md` ("Components")                                                                                   |
| A user-visible change                         | `README.md` when the front page changes, and the `[Unreleased]` section of `CHANGELOG.md` (Keep a Changelog) |
| Product purpose, users, principles            | `PRODUCT.md`                                                                                                 |
| Setup or contribution steps                   | `CONTRIBUTING.md`                                                                                            |

## Dependencies

- A new dependency needs the owner's approval. `pnpm add` and `pnpm remove` are behind a permission prompt (`.claude/settings.json`).
- No backward compatibility (early-stage project): a replaced name, shape, or stored value is removed, not aliased or migrated.

### Approved (owner, as of 2026-12-02T06:45:00+07:00)

Runtime: `solid-js`, `@solidjs/web`, `@solidjs/router`, `@solidjs/meta`, `@kobalte/core`, `@vanilla-extract/css`, `@vanilla-extract/recipes`, `@vanilla-extract/sprinkles`, `@fontsource-variable/geom`, `@fontsource-variable/jetbrains-mono`.

Development: `vite`, `@solidjs/vite-plugin`, `@vanilla-extract/vite-plugin`, `@kobalte/vanilla-extract`, `filesystem-routing`, `typescript`, `vitest`, `@vitest/browser-playwright`, `playwright`, `@solidjs/testing-library`, `@testing-library/jest-dom`, `@solidjs/diagnostics`, `@solidjs/start-devtools`, `eslint-plugin-solid`, `oxfmt`, `oxlint`, `knip`, `npm-check-updates`, `@types/node`, `storybook`, `storybook-solidjs-vite` (pinned exact: a prerelease build), `@storybook/addon-docs`, `@storybook/addon-a11y`, `@storybook/addon-vitest`, `@storybook/addon-mcp`, `remark-gfm`, `unplugin-icons` and `@iconify-json/keyline-icons` (2026-12-02, for the `Icon` glyphs: Keyline Icons through `unplugin-icons`, `architecture.md`).

## Stories

Every built component has a `<name>.stories.tsx` beside it, in Storybook's CSF 4 format (`preview.meta()` and `meta.story()` from `.storybook/preview.tsx`); a CSF 3 default export fails on Storybook 11 with `MissingRenderToCanvasError`. A component's story lands with the component, in the same change; a placeholder file is not a story. A component whose wrapper works around an open Kobalte defect that changes behaviour or accessibility adds `'unstable'` to the `tags` of its meta, and drops it when the issue item closes (`architecture.md`).

- One `Playground` per component turns the controls on (`parameters.controls: { disable: false, include: [...] }`); every other story pins one prop, so the docs page reads as a catalogue. Controls are off everywhere else.
- A behaviour (focus, a click handler, a disabled state) gets a story with a `play` function. Build JSX inside `render`, never in `args`: an element created at module scope is reused across renders.
- `pnpm test --project storybook` runs every story in Chromium at the width its `viewport` global names (phone, 390 px, by default; set `globals.viewport` for another). A story fails on:
  - an axe violation (`parameters.a11y.test` is `error`);
  - a `console.error`, or a Solid `[CODE]` diagnostic printed with `console.warn` (`parameters.consoleErrors: 'off'` opts out);
  - a page wider than the viewport (`parameters.overflow: 'allowed'` opts out).
    An opt-out names the finding in a comment beside it.
- A story that opens a modal or fixes itself to the window (popover, dialog, drawer, toast, a menu, a select list) sets `parameters.docs.story: { inline: false, iframeHeight }` on its meta, so the docs page shows it in a frame instead of locking the page.
- The Theme toolbar sets `data-theme` and `data-theme-mode` on `<html>` and never writes the `theme-preference` cookie, so Storybook cannot change the app's saved mode. A story that needs `ThemeContext` supplies its own value instead of mounting `ThemeProvider`, which writes the cookie.
- Story text follows "Sample data". A colour that is not meant to be read as text (`disabled`, `media`) is not shown on a page background; `media` goes on a dark backdrop.

## Licenses

- The repository has no licence file yet; the owner decides it.
- Reshaped is credited in `.storybook/stories/design-system.mdx` ("Attribution"). Its looks and token values are reproduced in this project's own code; no Reshaped source file is copied in.
- Keyline Icons (MIT) are credited in `README.md` ("Credits"), `DESIGN.md`, and the same Attribution section. Their SVG is compiled from `@iconify-json/keyline-icons` at build time; none is copied into the tree.

## Sample data

Every made-up value (fixtures, placeholder copy, labels, test names) names people, places, and things from Dan Brown's novels (Robert Langdon, Sophie Neveu, Leigh Teabing, Katherine Solomon, Vittoria Vetra, the Louvre, CERN) or Harry Potter (Hermione Granger, Harry Potter, Albus Dumbledore, Minerva McGonagall, Hogwarts, Gringotts, Diagon Alley). Never `John Doe`, `foo`, `bar`, or lorem ipsum.

- Addresses and hosts keep reserved names: `<first>.<last>@example.com`, `*.test`; never a real domain.
- IPs come from the documentation ranges (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`, `2001:db8::/32`).
- Codes and tokens may borrow spells (`EXPECTO-PATRONUM`), never something resembling a real secret.
- The demo fixture `src/fixtures/users.json` predates this rule (Ada Lovelace, Grace Hopper, Margaret Hamilton); new fixtures follow it.

## Secrets

- The project holds no secrets today. Never print a secret; never rewrite a `.env` file without consent (`.env` and `.env*.local` are ignored by git).
