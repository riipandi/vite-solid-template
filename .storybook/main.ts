import remarkGfm from 'remark-gfm'
import { defineMain } from 'storybook-solidjs-vite'

/**
 * `viteConfigPath` points at a config of its own: the app's `vite.config.ts`
 * plugins (`solid({ start: true })`, `fileRoutes`) leave the build without an
 * `iframe.html`.
 */
export default defineMain({
  framework: {
    name: 'storybook-solidjs-vite',
    options: { builder: { viteConfigPath: '.storybook/vite.config.ts' } }
  },
  stories: ['./stories/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  /**
   * The catalogue pages come first, in the order below. Every other group and
   * its components sort alphabetically; the stories inside a component keep
   * their file order, so `Playground` stays first.
   */
  storySorts: [
    {
      method: 'alphabetical',
      order: [
        'Introduction',
        'Components',
        'Styling',
        'Design System',
        'Theming',
        'Core Components',
        'Extra Components',
        'Foundations'
      ]
    }
  ],
  addons: [
    '@storybook/addon-a11y',
    '@storybook/addon-vitest',
    '@storybook/addon-mcp',
    {
      name: '@storybook/addon-docs',
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } }
    }
  ],
  core: {
    allowedHosts: ['localhost', '127.0.0.1'],
    disableTelemetry: true,
    disableWhatsNewNotifications: true,
    enableCrashReports: false
  },
  /** The manifests feed the MCP server in `storybook dev`; a static build only gets larger. */
  features: { componentsManifest: process.env.STORYBOOK_BUILD !== '1' }
})
