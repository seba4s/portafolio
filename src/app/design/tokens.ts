export type TokenName =
  | 'bg'
  | 'surface'
  | 'fg'
  | 'fgMuted'
  | 'accent'
  | 'accentText'
  | 'onAccent'
  | 'accent2'
  | 'border'
  /** Anillo de foco: debe contrastar ≥ 3:1 con el fondo (WCAG 1.4.11). */
  | 'focus'

/** Fuente de verdad de la paleta; theme.css debe reflejar estos valores. */
export const tokens: Record<'dark' | 'light', Record<TokenName, string>> = {
  dark: {
    bg: '#0B0B0C',
    surface: '#151517',
    fg: '#F2F2EC',
    fgMuted: '#9A9A92',
    accent: '#D4FF00',
    accentText: '#D4FF00',
    onAccent: '#0B0B0C',
    accent2: '#FF5A1F',
    border: 'rgba(242,242,236,.10)',
    focus: '#D4FF00',
  },
  light: {
    bg: '#F4F1EA',
    surface: '#FFFFFF',
    fg: '#0B0B0C',
    fgMuted: '#55554F',
    accent: '#D4FF00',
    accentText: '#587000',
    onAccent: '#0B0B0C',
    accent2: '#E84A10',
    border: 'rgba(11,11,12,.10)',
    focus: '#587000',
  },
}
