import fontSans from '@fontsource-variable/geom/files/geom-latin-wght-normal.woff2?url'
import fontMono from '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2?url'
import { HydrationScript } from '@solidjs/web'
import type { ParentProps } from 'solid-js'
import { ThemeScript } from '#/components/theme/theme-script'

// This document shell replaces index.html and renders the full HTML document.
// HydrationScript is stripped in client mode and activates when `ssr: true`.
export default function Document(props: ParentProps<{ nonce?: string }>) {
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
        <ThemeScript nonce={props.nonce} />
        <HydrationScript />
      </head>
      <body>{props.children}</body>
    </html>
  )
}
