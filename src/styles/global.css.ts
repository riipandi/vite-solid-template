import { globalStyle } from '@vanilla-extract/css'
import { baseLayer, utilitiesLayer } from './contract.css.ts'
import './fonts.css.ts'
import './reset.css.ts'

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
      minHeight: '100vh',
      padding: 0,
      fontStyle: 'normal',
      fontWeight: 400
    }
  }
})

globalStyle('.debug', {
  '@layer': {
    [utilitiesLayer]: {
      borderWidth: '1px',
      borderStyle: 'dashed',
      borderColor: '#f87171'
    }
  }
})
