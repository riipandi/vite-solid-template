import { assignVars, createGlobalTheme, globalStyle } from '@vanilla-extract/css'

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
  }
}

export const vars = createGlobalTheme(':root', lightTheme)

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
  }
}

globalStyle(':root', { colorScheme: 'light' })

globalStyle(':root[data-theme="dark"]', {
  vars: assignVars(vars, darkTheme),
  colorScheme: 'dark'
})

globalStyle(':root:not([data-theme])', {
  '@media': {
    '(prefers-color-scheme: dark)': {
      vars: assignVars(vars, darkTheme),
      colorScheme: 'dark'
    }
  }
})

globalStyle('body', {
  backgroundColor: vars.color.canvas,
  color: vars.color.text
})
