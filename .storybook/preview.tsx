import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import addonVitest from '@storybook/addon-vitest'
import { definePreview } from 'storybook-solidjs-vite'
import { FORCE_REMOUNT } from 'storybook/internal/core-events'
import { addons } from 'storybook/preview-api'
import { configure } from 'storybook/test'
import '#/styles/global.css.ts'
import { withTheme } from './decorator'
import { ThemedDocsContainer } from './docs-container'
import { STORYBOOK_THEME_GLOBAL } from './theme-global'

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

const isTestRun = () => Reflect.get(globalThis, '__vitest_browser__') === true

/**
 * `console.error` and a Solid diagnostic (`[CODE] message`, printed with
 * `console.warn`) are how a broken story reports itself: a story that logs one
 * fails. A story with a known defect opts out with
 * `parameters: { consoleErrors: 'off' }` and says why.
 */
const consoleErrors: string[] = []
const nativeConsoleError = console.error
const nativeConsoleWarn = console.warn
const diagnosticCode = /^\[[A-Z][A-Z0-9_]+\]/

const INTERACTIONS_GLOBAL = 'interactions'

/**
 * A story's `play` runs on every load in the UI, so the canvas flickers through
 * its clicks. Storybook has no option for it, but the project `beforeEach` runs
 * just before the render reads `renderOptions.autoplay`, and that render is
 * `currentRender`. The test run always plays; the UI plays only when the
 * Interactions toolbar global is `on`. A rerun from the Interactions panel
 * emits FORCE_REMOUNT, which plays the story it names once whatever the global.
 */
const rerunRequested = new Set<string>()
let listening = false

function setAutoplay(storyId: string, play: boolean) {
  if (isTestRun()) return
  if (!listening && addons.hasChannel()) {
    listening = true
    addons.getChannel().on(FORCE_REMOUNT, ({ storyId: id }: { storyId: string }) => {
      rerunRequested.add(id)
    })
  }
  if (rerunRequested.delete(storyId)) play = true
  const preview: unknown = Reflect.get(globalThis, '__STORYBOOK_PREVIEW__')
  const render = isObject(preview) ? preview.currentRender : undefined
  if (!isObject(render) || render.type !== 'story' || render.id !== storyId) return
  if (isObject(render.renderOptions)) render.renderOptions.autoplay = play
}

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

/** A late web font re-measures text mid-play; offline, the fallback stack does not shift. */
async function fontsLoaded() {
  const loading = Promise.allSettled(Array.from(document.fonts, (face) => face.load()))
  await Promise.race([loading, sleep(3000)])
}

/**
 * The test run renders every story at the width its `viewport` global names
 * (phone 390 px unless the story asks for more); a page wider than the window
 * means a layout that pushes the page sideways. A story whose content scrolls
 * inside its own box on purpose opts out with `parameters: { overflow: 'allowed' }`
 * and says why. The guard fails the story when the window is not the width the
 * viewport names, so the gate never passes without measuring.
 */
function assertViewportApplied(
  parameters: Record<string, unknown>,
  globals: Record<string, unknown>
) {
  const viewport = isObject(parameters.viewport) ? parameters.viewport : {}
  const options = isObject(viewport.options) ? viewport.options : {}
  const key = isObject(globals.viewport) ? globals.viewport.value : undefined
  const entry = typeof key === 'string' ? options[key] : undefined
  const styles = isObject(entry) && isObject(entry.styles) ? entry.styles : {}
  const expected = typeof styles.width === 'string' ? Number.parseInt(styles.width, 10) : undefined
  if (expected === undefined) {
    throw new Error(
      "The story has no viewport global the gate can read. Set `globals: { viewport: { value: 'phone' | 'desktop' | 'short', isRotated: false } }` (an object, never a string)."
    )
  }
  if (window.innerWidth !== expected) {
    throw new Error(
      `The viewport global names ${expected}px but the window is ${window.innerWidth}px, so the overflow gate would not measure what it claims.`
    )
  }
}

function assertNoHorizontalOverflow(
  parameters: Record<string, unknown>,
  globals: Record<string, unknown>
) {
  if (!isTestRun()) return
  assertViewportApplied(parameters, globals)
  if (parameters.overflow === 'allowed') return
  const { scrollWidth, clientWidth } = document.documentElement
  if (scrollWidth <= clientWidth) return
  const wide = Array.from(document.body.querySelectorAll('*'))
    .map((element) => ({ element, right: element.getBoundingClientRect().right }))
    .filter(({ right }) => right > clientWidth + 1)
    .slice(0, 3)
    .map(({ element, right }) => {
      const text = element.textContent?.trim().slice(0, 24)
      return `<${element.localName}${text ? ` "${text}"` : ''}> ends at ${Math.round(right)}px`
    })
  throw new Error(
    `The story is ${scrollWidth - clientWidth}px wider than the ${clientWidth}px viewport. Widest: ${wide.join(', ')}. ` +
      "Fix the layout, or set `parameters: { overflow: 'allowed' }` if the content scrolls on purpose."
  )
}

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonVitest()],
  decorators: [withTheme],
  parameters: {
    layout: 'padded',
    viewport: {
      options: {
        phone: { name: 'Phone', styles: { width: '390px', height: '844px' }, type: 'mobile' },
        desktop: { name: 'Desktop', styles: { width: '1200px', height: '900px' }, type: 'desktop' },
        /** A phone on its side with the keyboard up: a tall popup must scroll in it. */
        short: { name: 'Short', styles: { width: '390px', height: '320px' }, type: 'mobile' }
      }
    },
    options: {
      storySort: { order: ['Introduction', 'Components', 'Styling', 'Theming', 'Core', 'Extra'] }
    },
    /** Controls show only on a component's `Playground`, which turns them back on. */
    controls: { disable: true },
    docs: { container: ThemedDocsContainer },
    a11y: { test: 'error' }
  },
  globalTypes: {
    [STORYBOOK_THEME_GLOBAL]: {
      description: 'Colour mode of the canvas',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'system', title: 'System', icon: 'contrast' },
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' }
        ],
        dynamicTitle: true
      }
    },
    [INTERACTIONS_GLOBAL]: {
      description: 'Run each story play function when it loads',
      toolbar: {
        title: 'Interactions',
        icon: 'play',
        items: [
          { value: 'off', title: 'Interactions off', icon: 'stop' },
          { value: 'on', title: 'Interactions on', icon: 'play' }
        ],
        dynamicTitle: true
      }
    }
  },
  initialGlobals: {
    [STORYBOOK_THEME_GLOBAL]: 'system',
    [INTERACTIONS_GLOBAL]: 'off',
    /** Only the test run sizes the window; the UI keeps its fluid canvas. */
    viewport: isTestRun() ? { value: 'phone', isRotated: false } : undefined
  },
  /** Waits up to 10 s (testing-library's default is 1 s) so a loaded runner does not flake a settling story. */
  beforeAll: () => {
    configure({ asyncUtilTimeout: 10_000 })
  },
  beforeEach: async ({ id, globals }) => {
    setAutoplay(id, globals[INTERACTIONS_GLOBAL] === 'on')
    consoleErrors.length = 0
    console.error = (...args: unknown[]) => {
      consoleErrors.push(args.map(String).join(' ').slice(0, 300))
      nativeConsoleError(...args)
    }
    console.warn = (...args: unknown[]) => {
      const line = args.map(String).join(' ')
      if (diagnosticCode.test(line)) consoleErrors.push(line.slice(0, 300))
      nativeConsoleWarn(...args)
    }
    if (isTestRun()) await fontsLoaded()
  },
  afterEach: ({ parameters, globals }) => {
    console.error = nativeConsoleError
    console.warn = nativeConsoleWarn
    assertNoHorizontalOverflow(parameters, globals)
    if (parameters.consoleErrors !== 'off' && consoleErrors.length > 0) {
      throw new Error(
        `The story logged ${consoleErrors.length} console error(s):\n${consoleErrors.join('\n')}`
      )
    }
  }
})
