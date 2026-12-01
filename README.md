## Solid `with-vitest-browser-mode` template

This is `basic` with its test suite moved from jsdom to [Vitest browser mode](https://vitest.dev/guide/browser/) — same routes, same demo, and the **same test file**: `src/components/Counter.test.tsx` runs unchanged, in a real Chromium page instead of a simulated DOM. The diff against `basic` is the documentation of what browser mode changes.

**Deployment contract** (inherited from `basic`): zero server dependencies — `vite build` emits a purely static site; deploy `dist/client` anywhere. No server, no `start` script: Node hosts that run `npm start` after building (Firebase App Hosting, most buildpacks) need either the platform's static product or the SSR flip — see `basic`'s README. Test tooling never ships to the client.

## How browser mode fits this stack

- The `test.browser` block in `vite.config.ts` replaces `environment: 'jsdom'`: Vitest launches Chromium through Playwright (`provider: playwright()` from `@vitest/browser-playwright`) and runs each test file in a real page — real layout, real events, real CSS.
- `@solidjs/testing-library` and the `@testing-library/jest-dom` matchers work identically in both environments, which is why the test file needs no changes — jsdom is just no longer approximating the browser. Note Solid 2.0 batches DOM updates, so tests call `flush()` after firing events before asserting.
- Browsers need their binaries once per machine: `npx playwright install chromium`. If a test run fails asking for it, that is the fix.
- Set `headless: false` (or run `vitest --ui`) to watch tests execute in the open browser.

Everything else — file-system routing, data loading, the one-boolean `ssr: true` flip — is `basic`; see its README.

## Usage

Those templates dependencies are maintained via [pnpm](https://pnpm.io) via `pnpm up -Lri`.

This is the reason you see a `pnpm-lock.yaml`. That being said, any package manager will work. This file can be safely be removed once you clone a template.

```bash
$ npm install # or pnpm install or yarn install
$ npx playwright install chromium # once per machine
```

### Learn more on the [Solid Website](https://solidjs.com) and come chat with us on our [Discord](https://discord.com/invite/solidjs)

## Available Scripts

In the project directory, you can run:

### `npm run dev`

Runs the app in the development mode.<br>
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.<br>

### `npm run build`

Builds the static production site to `dist/client`, routes code-split.

### `npm run serve`

Serves the production build locally.

### `npm test`

Runs the test suite in headless Chromium.

## Deployment

Deploy the `dist/client` folder to any static host provider (netlify, surge, now, etc.)

## Vanilla Extract Docs

- <https://vanilla-extract.style/documentation/api/create-theme-contract>
- <https://vanilla-extract.style/documentation/theming>
- <https://vanilla-extract.style/documentation/style-composition>
- <https://vanilla-extract.style/documentation/test-environments>
- <https://vanilla-extract.style/documentation/api/style>
- <https://vanilla-extract.style/documentation/api/style-variants>
- <https://vanilla-extract.style/documentation/api/create-var>
- <https://vanilla-extract.style/documentation/api/fallback-var>
- <https://vanilla-extract.style/documentation/api/create-theme>
- <https://vanilla-extract.style/documentation/api/create-theme-contract>
- <https://vanilla-extract.style/documentation/api/assign-vars>
- <https://vanilla-extract.style/documentation/api/font-face>
- <https://vanilla-extract.style/documentation/api/keyframes>
- <https://vanilla-extract.style/documentation/api/create-container>
- <https://vanilla-extract.style/documentation/api/layer>
- <https://vanilla-extract.style/documentation/api/create-view-transition>
- <https://vanilla-extract.style/documentation/global-api/global-style>
- <https://vanilla-extract.style/documentation/global-api/create-global-theme>
- <https://vanilla-extract.style/documentation/global-api/create-global-theme-contract>
- <https://vanilla-extract.style/documentation/global-api/global-font-face>
- <https://vanilla-extract.style/documentation/global-api/create-global-var>
- <https://vanilla-extract.style/documentation/global-api/global-keyframes>
- <https://vanilla-extract.style/documentation/global-api/global-layer>
- <https://vanilla-extract.style/documentation/packages/sprinkles>
- <https://vanilla-extract.style/documentation/packages/recipes>
- <https://vanilla-extract.style/documentation/packages/dynamic>
- <https://vanilla-extract.style/documentation/packages/css-utils>

## This project was created with the [Solid CLI](https://github.com/solidjs-community/solid-cli)
