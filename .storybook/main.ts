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
  /** Top-level groups in the order the sidebar shows them; inside a group stories keep file order. */
  storySorts: [
    [
      'Introduction',
      'Components',
      'Styling',
      'Design System',
      'Theming',
      'Core',
      'Extra',
      'Styles',
      'Theme'
    ]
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
