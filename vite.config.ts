import solid from '@solidjs/vite-plugin'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'
import { playwright } from '@vitest/browser-playwright'
import { fileRoutes } from 'filesystem-routing/vite'
import unpluginIcons from 'unplugin-icons/vite'
import { defineConfig } from 'vitest/config'

export default defineConfig(({ mode }) => ({
  plugins: [
    vanillaExtractPlugin({ identifiers: mode === 'production' ? 'short' : 'debug' }),
    solid({
      ssr: false,
      start: true,
      extensions: ['.jsx', '.tsx'],
      diagnostics: true
    }),
    fileRoutes({ types: true, codeSplitting: false }),
    unpluginIcons({ compiler: 'solid', scale: 1 })
  ],
  build: {
    emptyOutDir: true,
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 1024,
    reportCompressedSize: false,
    target: 'esnext'
  },
  resolve: { tsconfigPaths: true },
  server: { port: 3000 },
  preview: { port: 3000 },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          globals: false,
          setupFiles: ['./vitest-setup.ts'],
          browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            instances: [{ browser: 'chromium' }]
          }
        }
      },
      {
        extends: './.storybook/vite.config.ts',
        plugins: [storybookTest({ configDir: './.storybook' })],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            instances: [{ browser: 'chromium' }]
          }
        }
      }
    ]
  }
}))
