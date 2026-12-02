import fontSans from '@fontsource-variable/geom/files/geom-latin-wght-normal.woff2?url'
import fontMono from '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2?url'
import { HydrationScript } from '@solidjs/web'
import type { ParentProps } from 'solid-js'
import { ThemeScript } from '#/components/theme/theme-script'
import { colorValues } from '#/styles/colors.css.ts'

/**
 * This document shell replaces index.html and renders the full HTML document.
 * HydrationScript is stripped in client mode and activates when `ssr: true`.
 */
export default function Document(props: ParentProps<{ nonce?: string }>) {
  return (
    <html lang='en'>
      <head>
        <meta charset='utf-8' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />

        {/* Theme Color */}
        <meta name='color-scheme' content='light dark' />
        <meta
          name='theme-color'
          media='(prefers-color-scheme: light)'
          content={colorValues.light.background.page}
        />
        <meta
          name='theme-color'
          media='(prefers-color-scheme: dark)'
          content={colorValues.dark.background.page}
        />

        {/* Preload Fonts */}
        <link rel='preload' as='font' type='font/woff2' href={fontSans} crossorigin='anonymous' />
        <link rel='preload' as='font' type='font/woff2' href={fontMono} crossorigin='anonymous' />

        {/* Favicon and Manifest */}
        <link rel='manifest' href='/manifest.json' />
        <link rel='shortcut icon' href='/favicon.ico' />
        <link rel='icon' type='image/x-icon' href='/favicon.ico' />
        <link rel='icon' type='image/svg+xml' href='/favicon.svg' />
        <link rel='apple-touch-icon' sizes='180x180' href='/favicon.png' />

        <title>Solid App</title>
        <ThemeScript nonce={props.nonce} />
        <HydrationScript />
      </head>
      <body>
        <div id='root'>{props.children}</div>
      </body>
    </html>
  )
}
