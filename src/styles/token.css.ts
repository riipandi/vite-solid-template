import { createGlobalTheme, globalStyle } from '@vanilla-extract/css'

export const vars = createGlobalTheme(':root', {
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
  }
})

globalStyle('body', {
  backgroundColor: vars.color.canvas,
  color: vars.color.text
})
