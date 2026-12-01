/**
 * Colour and shadow tokens, Reshaped structure. Light values are the
 * defaults on `:root`; dark mode overrides the same variables, so components
 * never branch on the colour scheme. Both modes are typed with the same shape,
 * so a token missing in one of them fails typecheck.
 *
 * CSS variables use kebab case:
 * `colors.background.primaryFaded` → `--color-background-primary-faded`,
 * `shadow.raised` → `--shadow-raised`.
 */

import { assignVars, globalStyle } from '@vanilla-extract/css'
import { createGlobalTheme, createGlobalThemeContract } from '@vanilla-extract/css'
import { themeLayer } from './tokens.css.ts'
import type { ColorMode, ColorTokens, ShadowTokens } from './types.ts'

/* Values ------------------------------------------------------------------ */

const lightColor: ColorTokens = {
  background: {
    neutral: '#DAD6CD',
    neutralFaded: '#EFEBE2',
    neutralHighlighted: '#C1BDB5',
    neutralHighlightedFaded: '#DAD6CD',
    primary: '#3A4FD1',
    primaryFaded: '#F4F7FF',
    primaryHighlighted: '#3245AC',
    primaryHighlightedFaded: '#E4EBFE',
    critical: '#C23B3B',
    criticalFaded: '#FEF4F3',
    criticalHighlighted: '#912727',
    criticalHighlightedFaded: '#FFE4E1',
    warning: '#E0A23A',
    warningFaded: '#FFF5E8',
    warningHighlighted: '#E5B46C',
    warningHighlightedFaded: '#FFE7C7',
    positive: '#5B7457',
    positiveFaded: '#EBFDE8',
    positiveHighlighted: '#445941',
    positiveHighlightedFaded: '#DEF2DB',
    disabled: '#D9D7D2',
    disabledFaded: '#EDEBE6',
    page: '#F3F1EC',
    pageFaded: '#EDEBE6',
    elevationBase: '#FFFFFF',
    elevationRaised: '#FFFFFF',
    elevationOverlay: '#FFFFFF'
  },
  border: {
    neutral: '#C1BDB5',
    neutralFaded: '#DAD6CD',
    primary: '#3A4FD1',
    primaryFaded: '#C9D6FE',
    critical: '#C23B3B',
    criticalFaded: '#FFC8C3',
    warning: '#E0A23A',
    warningFaded: '#FCD090',
    positive: '#5B7457',
    positiveFaded: '#CADFC6',
    disabled: '#D9D7D2'
  },
  foreground: {
    neutral: '#1F1E1C',
    neutralFaded: '#4F5359',
    primary: '#3A4FD1',
    critical: '#C23B3B',
    warning: '#6F4A03',
    positive: '#445941',
    disabled: '#9DA2A9'
  },
  onBackground: {
    neutral: '#1F1E1C',
    primary: '#FFFFFF',
    critical: '#FFFFFF',
    warning: '#1F1E1C',
    positive: '#FFFFFF',
    brand: '#1F1E1C'
  },
  brand: '#E2664B',
  white: '#FFFFFF',
  black: '#000000'
}

const darkColor: ColorTokens = {
  background: {
    neutral: '#535250',
    neutralFaded: '#3B3A38',
    neutralHighlighted: '#6D6C69',
    neutralHighlightedFaded: '#535250',
    primary: '#3A4FD1',
    primaryFaded: '#10175F',
    primaryHighlighted: '#3245AC',
    primaryHighlightedFaded: '#202E84',
    critical: '#C23B3B',
    criticalFaded: '#4A0107',
    criticalHighlighted: '#912727',
    criticalHighlightedFaded: '#6D1216',
    warning: '#E0A23A',
    warningFaded: '#332001',
    warningHighlighted: '#E5B46C',
    warningHighlightedFaded: '#503400',
    positive: '#5B7457',
    positiveFaded: '#1A2818',
    positiveHighlighted: '#445941',
    positiveHighlightedFaded: '#2E402C',
    disabled: '#3B3A38',
    disabledFaded: '#1F1E1C',
    page: '#1F1E1C',
    pageFaded: '#3B3A38',
    elevationBase: '#252420',
    elevationRaised: '#27241D',
    elevationOverlay: '#3B3A38'
  },
  border: {
    neutral: '#6D6C69',
    neutralFaded: '#535250',
    primary: '#3A4FD1',
    primaryFaded: '#202E84',
    critical: '#C23B3B',
    criticalFaded: '#6D1216',
    warning: '#E0A23A',
    warningFaded: '#503400',
    positive: '#5B7457',
    positiveFaded: '#2E402C',
    disabled: '#535250'
  },
  foreground: {
    neutral: '#F3F1EC',
    neutralFaded: '#B9BEC6',
    primary: '#A5BBFF',
    critical: '#FFA099',
    warning: '#E5B46C',
    positive: '#AEC5AB',
    disabled: '#6B6F76'
  },
  onBackground: {
    neutral: '#F3F1EC',
    primary: '#FFFFFF',
    critical: '#FFFFFF',
    warning: '#1F1E1C',
    positive: '#FFFFFF',
    brand: '#1F1E1C'
  },
  brand: '#E2664B',
  white: '#FFFFFF',
  black: '#000000'
}

/**
 * Shadows: `outline` for flat surfaces, `raised` for cards and popovers,
 * `overlay` for modals; `-intense` doubles the opacity.
 */
const lightShadow: ShadowTokens = {
  outline: '0px 1px 2px -0.5px #0000000F, 0px 2px 3px -1px #0000000F',
  outlineIntense: '0px 1px 2px -0.5px #0000001F, 0px 2px 3px -1px #0000001F',
  raised: '0px 8px 12px -4px #00000014, 0px 1px 2px 0px #0000001A',
  raisedIntense: '0px 8px 12px -4px #00000029, 0px 1px 2px 0px #00000033',
  overlay: '0px 16px 24px -4px #0000000F, 0px 8px 12px -4px #0000000F, 0px 4px 6px -2px #0000000F',
  overlayIntense:
    '0px 16px 24px -4px #0000001F, 0px 8px 12px -4px #0000001F, 0px 4px 6px -2px #0000001F'
}

/** Dark mode uses a white top highlight instead of a dark edge. */
const darkShadow: ShadowTokens = {
  outline: '0px -1px 2px -0.5px #FFFFFF0F, 0px -1px 3px -1px #FFFFFF0D',
  outlineIntense: '0px -1px 2px -0.5px #FFFFFF1F, 0px -1px 3px -1px #FFFFFF1A',
  raised: '0px 8px 12px -4px #00000014, 0px -1.5px 2px -1px #FFFFFF1A',
  raisedIntense: '0px 8px 12px -4px #00000029, 0px -1.5px 2px -1px #FFFFFF33',
  overlay: '0px 16px 24px -4px #0000000F, 0px 8px 12px -4px #0000000F, 0px 8px 6px -4px #0000000F',
  overlayIntense:
    '0px 16px 24px -4px #0000001F, 0px 8px 12px -4px #0000001F, 0px 8px 6px -4px #0000001F'
}

/** Raw values per mode, for non-CSS use such as `<meta name="theme-color">`. */
export const colorValues: Record<ColorMode, ColorTokens> = { light: lightColor, dark: darkColor }

/* Variables --------------------------------------------------------------- */

const kebab = (path: string[]) =>
  path.map((key) => key.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`)).join('-')

export const colors = createGlobalThemeContract(lightColor, (_value, path) =>
  kebab(['color', ...path])
)
export const shadow = createGlobalThemeContract(lightShadow, (_value, path) =>
  kebab(['shadow', ...path])
)

createGlobalTheme(
  ':root',
  { color: colors, shadow },
  {
    '@layer': themeLayer,
    color: lightColor,
    shadow: lightShadow
  }
)

/** `data-theme` (set by ThemeScript/ThemeProvider) picks an explicit mode. */
createGlobalTheme(
  ':root[data-theme="dark"]',
  { color: colors, shadow },
  {
    '@layer': themeLayer,
    color: darkColor,
    shadow: darkShadow
  }
)

/** Without `data-theme` (e.g. JS disabled), follow the OS preference. */
globalStyle(':root:not([data-theme])', {
  '@layer': {
    [themeLayer]: {
      '@media': {
        '(prefers-color-scheme: dark)': {
          vars: assignVars({ color: colors, shadow }, { color: darkColor, shadow: darkShadow })
        }
      }
    }
  }
})

globalStyle(':root', { '@layer': { [themeLayer]: { colorScheme: 'light dark' } } })
globalStyle(':root[data-theme="light"]', { '@layer': { [themeLayer]: { colorScheme: 'light' } } })
globalStyle(':root[data-theme="dark"]', { '@layer': { [themeLayer]: { colorScheme: 'dark' } } })
