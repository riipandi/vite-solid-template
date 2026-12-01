import { globalStyle } from '@vanilla-extract/css'
import { resetLayer } from './contract.css'

globalStyle(':where(*, *::before, *::after)', {
  '@layer': {
    [resetLayer]: { boxSizing: 'border-box' }
  }
})

globalStyle(':where(*, *::before, *::after)', {
  '@layer': {
    [resetLayer]: {
      borderWidth: 0,
      borderStyle: 'solid',
      borderColor: 'currentColor'
    }
  }
})

globalStyle(':where(html)', {
  '@layer': {
    [resetLayer]: {
      lineHeight: 1.5,
      WebkitTextSizeAdjust: '100%',
      tabSize: 4,
      colorScheme: 'light dark',
      WebkitTapHighlightColor: 'transparent'
    }
  }
})

globalStyle(':where(body)', {
  '@layer': {
    [resetLayer]: {
      margin: 0,
      lineHeight: 'inherit',
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale'
    }
  }
})

globalStyle(':where(h1, h2, h3, h4, h5, h6)', {
  '@layer': {
    [resetLayer]: {
      fontSize: 'inherit',
      fontWeight: 'inherit'
    }
  }
})

globalStyle(':where(h1, h2, h3, h4, h5, h6, p, blockquote, figure, pre, dl, dd)', {
  '@layer': {
    [resetLayer]: { margin: 0 }
  }
})

globalStyle(':where(a)', {
  '@layer': {
    [resetLayer]: {
      color: 'inherit',
      textDecoration: 'inherit'
    }
  }
})

globalStyle(':where(b, strong)', {
  '@layer': {
    [resetLayer]: { fontWeight: 'bolder' }
  }
})

globalStyle(':where(code, kbd, samp, pre)', {
  '@layer': {
    [resetLayer]: {
      fontFamily:
        'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
      fontSize: '1em'
    }
  }
})

globalStyle(':where(small)', {
  '@layer': {
    [resetLayer]: { fontSize: '80%' }
  }
})

globalStyle(':where(sub, sup)', {
  '@layer': {
    [resetLayer]: {
      position: 'relative',
      fontSize: '75%',
      lineHeight: 0,
      verticalAlign: 'baseline'
    }
  }
})

globalStyle(':where(sub)', {
  '@layer': {
    [resetLayer]: { bottom: '-0.25em' }
  }
})

globalStyle(':where(sup)', {
  '@layer': {
    [resetLayer]: { top: '-0.5em' }
  }
})

globalStyle(':where(ol, ul, menu)', {
  '@layer': {
    [resetLayer]: {
      margin: 0,
      padding: 0,
      listStyle: 'none'
    }
  }
})

globalStyle(':where(img, svg, video, canvas, audio, iframe, embed, object)', {
  '@layer': {
    [resetLayer]: { display: 'block' }
  }
})

globalStyle(':where(img, video)', {
  '@layer': {
    [resetLayer]: {
      maxWidth: '100%',
      height: 'auto'
    }
  }
})

globalStyle(':where(button, input, optgroup, select, textarea)', {
  '@layer': {
    [resetLayer]: {
      margin: 0,
      padding: 0,
      color: 'inherit',
      font: 'inherit'
    }
  }
})

globalStyle(':where(button, [type="button"], [type="reset"], [type="submit"])', {
  '@layer': {
    [resetLayer]: {
      WebkitAppearance: 'button',
      appearance: 'button',
      backgroundColor: 'transparent',
      backgroundImage: 'none'
    }
  }
})

globalStyle(':where(button, [role="button"])', {
  '@layer': {
    [resetLayer]: { cursor: 'pointer' }
  }
})

globalStyle(':where(:disabled)', {
  '@layer': {
    [resetLayer]: { cursor: 'default' }
  }
})

globalStyle(':where(textarea)', {
  '@layer': {
    [resetLayer]: { resize: 'vertical' }
  }
})

globalStyle(':where(input::placeholder, textarea::placeholder)', {
  '@layer': {
    [resetLayer]: {
      opacity: 1,
      color: 'var(--color-text-secondary, #9ca3af)'
    }
  }
})

globalStyle(
  ':where([type="search"]::-webkit-search-decoration, [type="search"]::-webkit-search-cancel-button)',
  {
    '@layer': {
      [resetLayer]: { WebkitAppearance: 'none' }
    }
  }
)

globalStyle(':where(fieldset)', {
  '@layer': {
    [resetLayer]: {
      margin: 0,
      padding: 0
    }
  }
})

globalStyle(':where(legend)', {
  '@layer': {
    [resetLayer]: { padding: 0 }
  }
})

globalStyle(':where(table)', {
  '@layer': {
    [resetLayer]: {
      textIndent: 0,
      borderColor: 'inherit',
      borderCollapse: 'collapse'
    }
  }
})

globalStyle(':where(hr)', {
  '@layer': {
    [resetLayer]: {
      height: 0,
      color: 'inherit',
      borderTopWidth: '1px'
    }
  }
})

globalStyle(':where(summary)', {
  '@layer': {
    [resetLayer]: { display: 'list-item' }
  }
})

globalStyle(':where(dialog)', {
  '@layer': {
    [resetLayer]: {
      padding: 0,
      outline: 'none'
    }
  }
})

globalStyle(':where([hidden])', {
  '@layer': {
    [resetLayer]: { display: 'none' }
  }
})

globalStyle(':where(:focus-visible)', {
  '@layer': {
    [resetLayer]: {
      '@media': {
        '(hover: none) and (pointer: coarse)': {
          outline: 'none'
        }
      }
    }
  }
})

globalStyle(':where(html[data-theme="light"])', {
  '@layer': {
    [resetLayer]: { colorScheme: 'light' }
  }
})

globalStyle(':where(html[data-theme="dark"])', {
  '@layer': {
    [resetLayer]: { colorScheme: 'dark' }
  }
})

globalStyle(':where(html:not([data-theme]))', {
  '@layer': {
    [resetLayer]: { colorScheme: 'light dark' }
  }
})
