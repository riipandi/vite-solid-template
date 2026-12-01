import { assignVars, fallbackVar, globalStyle } from '@vanilla-extract/css'
import { createTheme, createThemeContract } from '@vanilla-extract/css'
import { themeLayer } from './contract.css.ts'
import { fontSans, fontMono } from './fonts.css.ts'

export const vars = createThemeContract({
  color: {
    accent: null,
    accentHover: null,
    accentSoft: null,
    border: null,
    canvas: null,
    danger: null,
    dangerHover: null,
    muted: null,
    surface: null,
    text: null
  },
  radius: {
    control: null
  },
  font: {
    body: null,
    mono: null
  }
})

const lightTheme = {
  color: {
    accent: '#365a49',
    accentHover: '#274333',
    accentSoft: '#edf2ee',
    border: '#dfe4e0',
    canvas: '#f8f9f7',
    danger: '#a8342a',
    dangerHover: '#8f2922',
    muted: '#626b65',
    surface: '#ffffff',
    text: '#202722'
  },
  radius: {
    control: '0.5rem'
  },
  font: {
    body: fontSans,
    mono: fontMono
  }
}

const darkTheme = {
  color: {
    accent: '#a5cfb3',
    accentHover: '#bfdfc8',
    accentSoft: '#24372b',
    border: '#38473d',
    canvas: '#141a16',
    danger: '#ffaaa2',
    dangerHover: '#ffc2bc',
    muted: '#aab5ad',
    surface: '#202822',
    text: '#e7eee9'
  },
  radius: {
    control: '0.5rem'
  },
  font: {
    body: fontSans,
    mono: fontMono
  }
}

export const lightThemeClass = createTheme(vars, { '@layer': themeLayer, ...lightTheme })
export const darkThemeClass = createTheme(vars, { '@layer': themeLayer, ...darkTheme })

globalStyle(`:root.${lightThemeClass}`, { colorScheme: 'light' })
globalStyle(`:root.${darkThemeClass}`, { colorScheme: 'dark' })

globalStyle(`:root:not(.${lightThemeClass}):not(.${darkThemeClass})`, {
  vars: assignVars(vars, lightTheme),
  colorScheme: 'light',
  '@media': {
    '(prefers-color-scheme: dark)': {
      vars: assignVars(vars, darkTheme),
      colorScheme: 'dark'
    }
  }
})

globalStyle('body', {
  backgroundColor: fallbackVar(vars.color.canvas, lightTheme.color.canvas),
  color: fallbackVar(vars.color.text, lightTheme.color.text),
  fontFamily: fallbackVar(vars.font.body, `${fontSans}, system-ui, sans-serif`)
})

globalStyle('code, kbd, samp, pre', {
  fontFamily: fallbackVar(vars.font.mono, `${fontMono}, monospace`)
})
