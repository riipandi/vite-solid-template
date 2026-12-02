import { DocsContainer } from '@storybook/addon-docs/blocks'
import type { DocsContainerProps } from '@storybook/addon-docs/blocks'
import { docsTheme } from './docs-theme'

/**
 * A docs page is rendered by React outside any story, so the story decorator
 * never wraps it: this container gives the page chrome the toolbar's look on
 * every render. It calls `DocsContainer` as a function inside its own render,
 * which keeps this file free of a React import the project does not depend on.
 */
export function ThemedDocsContainer(props: DocsContainerProps) {
  return DocsContainer({ ...props, theme: docsTheme() })
}
