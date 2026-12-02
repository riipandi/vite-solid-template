/**
 * Colour and shadow tokens. Light values are the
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
    neutral: '#EBEBEB',
    neutralFaded: '#00000008',
    neutralHighlighted: '#E2E2E2',
    neutralHighlightedFaded: '#00000008',
    primary: '#1860FA',
    primaryFaded: '#F5F9FF',
    primaryHighlighted: '#014CE7',
    primaryHighlightedFaded: '#1860FA0F',
    critical: '#DC3246',
    criticalFaded: '#FFF6F6',
    criticalHighlighted: '#C71335',
    criticalHighlightedFaded: '#DC32460F',
    warning: '#FDB500',
    warningFaded: '#FFF7EB',
    warningHighlighted: '#DC9D00',
    warningHighlightedFaded: '#FDB5000F',
    positive: '#238649',
    positiveFaded: '#EFFDF2',
    positiveHighlighted: '#02763A',
    positiveHighlightedFaded: '#2386490F',
    disabled: '#EEEEEE',
    disabledFaded: '#F8F8F8',
    page: '#FFFFFF',
    pageFaded: '#F8F8F8',
    elevationBase: '#FFFFFF',
    elevationRaised: '#FFFFFF',
    elevationOverlay: '#FFFFFF'
  },
  border: {
    neutral: '#0000001F',
    neutralFaded: '#00000014',
    primary: '#0752EC',
    primaryFaded: '#E4ECF9',
    critical: '#CE1F3B',
    criticalFaded: '#F8E6E5',
    warning: '#EDAA00',
    warningFaded: '#FAE9CE',
    positive: '#0E7A3E',
    positiveFaded: '#E2EFE5',
    disabled: '#0000000F'
  },
  foreground: {
    neutral: '#1F1F1F',
    neutralFaded: '#6F6F6F',
    primary: '#0C55EF',
    critical: '#C30A32',
    warning: '#896100',
    positive: '#147D41',
    disabled: '#8F8F8F'
  },
  onBackground: {
    neutral: '#000000',
    primary: '#FFFFFF',
    critical: '#FFFFFF',
    warning: '#000000',
    positive: '#FFFFFF',
    brand: '#1860FA'
  },
  brand: '#1860FA',
  white: '#FFFFFF',
  black: '#000000'
}

const darkColor: ColorTokens = {
  background: {
    neutral: '#333333',
    neutralFaded: '#FFFFFF0A',
    neutralHighlighted: '#3D3D3D',
    neutralHighlightedFaded: '#FFFFFF0D',
    primary: '#2F68DF',
    primaryFaded: '#1A1F29',
    primaryHighlighted: '#3C76EF',
    primaryHighlightedFaded: '#2F68DF14',
    critical: '#CA4951',
    criticalFaded: '#271C1C',
    criticalHighlighted: '#D9565D',
    criticalHighlightedFaded: '#CA495114',
    warning: '#F9B300',
    warningFaded: '#241E16',
    warningHighlighted: '#D99B00',
    warningHighlightedFaded: '#F9B30014',
    positive: '#357C4C',
    positiveFaded: '#1C211D',
    positiveHighlighted: '#448A59',
    positiveHighlightedFaded: '#357C4C14',
    disabled: '#292929',
    disabledFaded: '#1C1C1C',
    page: '#0D0D0D',
    pageFaded: '#121212',
    elevationBase: '#161616',
    elevationRaised: '#191919',
    elevationOverlay: '#1D1D1D'
  },
  border: {
    neutral: '#FFFFFF1F',
    neutralFaded: '#FFFFFF14',
    primary: '#4E89FF',
    primaryFaded: '#292E38',
    critical: '#ED696E',
    criticalFaded: '#362B2A',
    warning: '#FFDCA2',
    warningFaded: '#332D24',
    positive: '#549A68',
    positiveFaded: '#2A2F2B',
    disabled: '#FFFFFF0F'
  },
  foreground: {
    neutral: '#F2F2F2',
    neutralFaded: '#ABABAB',
    primary: '#82ADFF',
    critical: '#FF8385',
    warning: '#E1A100',
    positive: '#76C28B',
    disabled: '#555555'
  },
  onBackground: {
    neutral: '#FFFFFF',
    primary: '#FFFFFF',
    critical: '#FFFFFF',
    warning: '#000000',
    positive: '#FFFFFF',
    brand: '#1860FA'
  },
  brand: '#1860FA',
  white: '#FFFFFF',
  black: '#000000'
}

/**
 * Shadows: `outline` for flat surfaces, `raised` for raised cards, `overlay`
 * for floating surfaces (popovers, menus, tooltips, dialogs); `-intense`
 * doubles the opacity.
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
