import type { ParentProps } from "solid-js";
import { HydrationScript } from "@solidjs/web";

// The document shell (the index.html replacement), picked up by the
// src/Document.* convention; it must render the full <html> and ships no
// client JS. <HydrationScript /> is stripped from the prerendered shell in
// client mode and activates under `ssr: true`. Delete this file to fall
// back to the plugin's built-in shell.
export default function Document(props: ParentProps) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        {/* The StyleX dev plugin serves its stylesheet and runtime virtually. */}
        {import.meta.env.DEV && <link rel="stylesheet" href="/virtual:stylex.css" />}
        <title>Solid App</title>
        <HydrationScript />
      </head>
      <body>
        {import.meta.env.DEV && <script type="module" src="/@id/virtual:stylex:runtime" />}
        {props.children}
      </body>
    </html>
  );
}
