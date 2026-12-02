import { DocsContainer } from '@storybook/addon-docs/blocks'
import type { DocsContainerProps } from '@storybook/addon-docs/blocks'
import { docsTheme } from './docs-theme'

/**
 * Storybook sets running text at 14px under a 32px title, which reads small in
 * Allo. Raising the body to 15px with a looser leading keeps the steps to the
 * headings (h3 20, h2 24, h1 32) proportional. `DocsContainer` rebuilds its
 * theme from colours and fonts only, so a size scale cannot ride on the theme;
 * these rules sit one tag above Storybook's `:where()` selectors instead.
 */
const docsTypeScale = `
.sbdocs-content :is(p, li) { font-size: 15px; line-height: 1.7; }
.sbdocs-content :is(p, li) code { font-size: 0.875em; }
.sbdocs-content h4 { font-size: 16px; }
.sbdocs-content :is(h5, h6) { font-size: 15px; }
`

const typeScaleId = 'docs-type-scale'
if (!document.getElementById(typeScaleId)) {
  const style = document.createElement('style')
  style.id = typeScaleId
  style.textContent = docsTypeScale
  document.head.append(style)
}

/**
 * A docs page is rendered by React outside any story, so the story decorator
 * never wraps it: this container gives the page chrome the toolbar's look on
 * every render. It calls `DocsContainer` as a function inside its own render,
 * which keeps this file free of a React import the project does not depend on.
 */
export function ThemedDocsContainer(props: DocsContainerProps) {
  return DocsContainer({ ...props, theme: docsTheme() })
}
