import fontSans from '@fontsource-variable/geom/files/geom-latin-wght-normal.woff2?url'
import fontMono from '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2?url'
import { HydrationScript } from '@solidjs/web'
import type { ParentProps } from 'solid-js'
import { ThemeScript } from '#/components/theme/theme-script'

// The document shell (the index.html replacement), picked up by the
// src/Document.* convention; it must render the full <html> and ships no
// client JS. <HydrationScript /> is stripped from the prerendered shell in
// client mode and activates under `ssr: true`. Delete this file to fall
// back to the plugin's built-in shell.
export default function Document(props: ParentProps) {
  return (
    <html lang='en'>
      <head>
        <meta charset='utf-8' />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <meta name='color-scheme' content='light dark' />
        <link rel='preload' as='font' type='font/woff2' href={fontSans} crossorigin='anonymous' />
        <link rel='preload' as='font' type='font/woff2' href={fontMono} crossorigin='anonymous' />
        <link rel='icon' href='/favicon.ico' />
        <title>Solid App</title>
        <HydrationScript />
        <ThemeScript />
      </head>
      <body>{props.children}</body>
    </html>
  )
}
