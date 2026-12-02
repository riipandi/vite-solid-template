// Registers @testing-library/jest-dom's matchers (toHaveTextContent etc.)
// with vitest's expect, including their types.
import '@testing-library/jest-dom/vitest'
// Design tokens and global styles, so computed styles in tests match the app.
import '#/styles/global.css.ts'
// Each test starts on an empty page, so focus and the tab order carry no leftovers.
import { cleanup } from '@solidjs/testing-library'
import { afterEach } from 'vitest'

afterEach(cleanup)
