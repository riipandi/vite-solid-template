import solid from '@solidjs/vite-plugin'
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'
import unpluginIcons from 'unplugin-icons/vite'
import { defineConfig } from 'vite'

/**
 * Storybook's own Vite config. The app config adds `solid({ start: true })` and
 * `fileRoutes`, which take over the HTML entry and leave `storybook build`
 * without an `iframe.html`; stories need only the style and JSX transforms.
 */
export default defineConfig(({ mode }) => ({
  plugins: [
    vanillaExtractPlugin({ identifiers: mode === 'production' ? 'short' : 'debug' }),
    solid({ ssr: false, extensions: ['.jsx', '.tsx'], diagnostics: true }),
    unpluginIcons({ compiler: 'solid', scale: 1 })
  ],
  resolve: { tsconfigPaths: true }
}))
