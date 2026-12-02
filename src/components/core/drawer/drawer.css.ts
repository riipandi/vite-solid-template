import { style } from '@vanilla-extract/css'
import { duration, easing, stroke, unit, zIndex } from '#/styles/tokens.css.ts'
import { backdrop } from '../dialog/dialog.css.ts'

/**
 * Drawer styles. Kobalte's Drawer owns the motion: it keeps the panel mounted
 * through its own closing state, sets the panel's `transform` from the drag and
 * the snap point, and sets the backdrop's `opacity` from how far the panel is
 * open. This file supplies the edge the panel sits on and the transitions those
 * inline values run through, so a close slides out too (unlike the dialog, whose
 * content Kobalte unmounts at once). Reduced motion removes the transitions;
 * Kobalte then closes without waiting.
 */

export const overlay = style([
  backdrop,
  {
    transition: `opacity ${duration.medium} ${easing.standard}`,
    '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } }
  }
])

export const panel = style({
  position: 'fixed',
  zIndex: zIndex.fixed,
  boxSizing: 'border-box',
  overflow: 'auto',
  overscrollBehavior: 'contain',
  outline: 'none',
  overflowWrap: 'anywhere',
  transition: `transform ${duration.medium} ${easing.decelerate}`,
  selectors: {
    '&[data-closing]': { transitionTimingFunction: easing.accelerate },
    '&[data-side="left"], &[data-side="right"]': {
      insetBlock: 0,
      width: `calc(${unit.x1} * 100)`,
      maxWidth: `calc(100vw - ${unit.x8})`
    },
    '&[data-side="top"], &[data-side="bottom"]': {
      insetInline: 0,
      maxHeight: `calc(100dvh - ${unit.x8})`
    },
    '&[data-side="left"]': {
      left: 0,
      borderWidth: `0 ${stroke.thin} 0 0`,
      borderTopLeftRadius: 0,
      borderBottomLeftRadius: 0
    },
    '&[data-side="right"]': {
      right: 0,
      borderWidth: `0 0 0 ${stroke.thin}`,
      borderTopRightRadius: 0,
      borderBottomRightRadius: 0
    },
    '&[data-side="top"]': {
      top: 0,
      borderWidth: `0 0 ${stroke.thin} 0`,
      borderTopLeftRadius: 0,
      borderTopRightRadius: 0
    },
    '&[data-side="bottom"]': {
      bottom: 0,
      borderWidth: `${stroke.thin} 0 0 0`,
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0
    }
  },
  '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } }
})
