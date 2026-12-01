import { globalStyle } from '@vanilla-extract/css'
import { colors } from '#/styles/colors.css.ts'
import { baseLayer, fontFamily, typography } from '#/styles/tokens.css.ts'

globalStyle('html', {
  '@layer': {
    [baseLayer]: {
      scrollBehavior: 'smooth'
    }
  }
})

globalStyle('body', {
  '@layer': {
    [baseLayer]: {
      backgroundColor: colors.background.page,
      color: colors.foreground.neutral,
      minHeight: '100vh',
      fontStyle: 'normal',
      padding: 0,
      ...typography.paragraph.medium
    }
  }
})

globalStyle('::selection', {
  '@layer': {
    [baseLayer]: { backgroundColor: colors.background.primaryHighlightedFaded }
  }
})

globalStyle('code, kbd, samp, pre', {
  '@layer': {
    [baseLayer]: {
      fontFamily: fontFamily.monospace
    }
  }
})
