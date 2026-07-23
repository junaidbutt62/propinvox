/**
 * THEME SYSTEM — Single source of truth for all colors.
 * Change the website's entire color scheme by editing ONLY this file.
 * Every component imports from here. Do NOT hardcode colors elsewhere.
 *
 * To create a new theme: copy this file, swap the palette values below,
 * and update the `colors` object to reference your new palette shades.
 * Then update the matching CSS variables in src/index.css :root block.
 */

// ---- Base palette ramps (each shade 50–950) ----
export const palette = {
  // Blue — Primary (trust, stability, professionalism)
  blue: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
    950: '#172554',
  },
  // Cyan — Secondary (clarity, communication)
  cyan: {
    50: '#ecfeff',
    100: '#cffafe',
    200: '#a5f3fc',
    300: '#67e8f9',
    400: '#22d3ee',
    500: '#06b6d4',
    600: '#0891b2',
    700: '#0e7490',
    800: '#155e75',
    900: '#164e63',
    950: '#083344',
  },
  // Rose — Accent (energy, action, warmth)
  rose: {
    50: '#fff1f2',
    100: '#ffe4e6',
    200: '#fecdd3',
    300: '#fda4af',
    400: '#fb7185',
    500: '#f43f5e',
    600: '#e11d48',
    700: '#be123c',
    800: '#9f1239',
    900: '#881337',
    950: '#4c0519',
  },
  // Slate — Neutrals (dark backgrounds, text)
  slate: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
    950: '#020617',
  },
  // Success
  green: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
  },
  // Warning
  orange: {
    50: '#fff7ed',
    100: '#ffedd5',
    200: '#fed7aa',
    300: '#fdba74',
    400: '#fb923c',
    500: '#f97316',
    600: '#ea580c',
    700: '#c2410c',
    800: '#9a3412',
    900: '#7c2d12',
  },
  // Danger
  red: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
  },
} as const;

// ---- Semantic color tokens ----
export const colors = {
  // Primary
  primary: palette.blue[500],
  primaryHover: palette.blue[600],
  primaryActive: palette.blue[700],
  primaryLight: palette.blue[400],
  primaryDark: palette.blue[700],
  primaryBg: palette.blue[50],
  primaryBgHover: palette.blue[100],

  // Secondary
  secondary: palette.cyan[500],
  secondaryHover: palette.cyan[600],
  secondaryLight: palette.cyan[400],
  secondaryDark: palette.cyan[700],
  secondaryBg: palette.cyan[50],

  // Accent
  accent: palette.rose[500],
  accentHover: palette.rose[600],
  accentLight: palette.rose[400],
  accentDark: palette.rose[700],
  accentBg: palette.rose[50],

  // Backgrounds
  background: palette.slate[50],
  backgroundAlt: '#ffffff',
  darkBackground: palette.slate[950],
  darkBackgroundAlt: palette.slate[900],
  sectionBackground: palette.slate[100],
  sectionBackgroundDark: palette.slate[900],
  cardBackground: '#ffffff',
  cardBackgroundDark: palette.slate[800],
  navbarBackground: 'rgba(255, 255, 255, 0.85)',
  navbarBackgroundDark: 'rgba(2, 6, 23, 0.85)',
  footerBackground: palette.slate[950],
  footerBackgroundAlt: palette.slate[900],

  // Text
  text: palette.slate[900],
  textLight: palette.slate[700],
  textMuted: palette.slate[500],
  textInverse: '#ffffff',
  textInverseMuted: palette.slate[300],
  textOnPrimary: '#ffffff',
  textOnAccent: '#ffffff',

  // Border
  border: palette.slate[200],
  borderLight: palette.slate[100],
  borderDark: palette.slate[700],
  borderFocus: palette.blue[500],

  // States
  success: palette.green[500],
  successBg: palette.green[50],
  successText: palette.green[700],
  warning: palette.orange[500],
  warningBg: palette.orange[50],
  warningText: palette.orange[700],
  danger: palette.red[500],
  dangerBg: palette.red[50],
  dangerText: palette.red[700],
  muted: palette.slate[400],
  hover: palette.slate[100],
  hoverDark: palette.slate[800],

  // Buttons
  buttonPrimary: palette.blue[500],
  buttonPrimaryHover: palette.blue[600],
  buttonSecondary: palette.cyan[500],
  buttonSecondaryHover: palette.cyan[600],
  buttonOutline: 'transparent',
  buttonOutlineBorder: palette.slate[300],
  buttonOutlineHover: palette.slate[50],
  buttonGhost: 'transparent',
  buttonGhostHover: palette.slate[100],
  buttonDanger: palette.red[500],
  buttonDangerHover: palette.red[600],
  buttonText: '#ffffff',

  // Gradients
  gradientPrimary: `linear-gradient(135deg, ${palette.blue[500]} 0%, ${palette.cyan[500]} 100%)`,
  gradientAccent: `linear-gradient(135deg, ${palette.rose[400]} 0%, ${palette.rose[600]} 100%)`,
  gradientDark: `linear-gradient(135deg, ${palette.slate[900]} 0%, ${palette.slate[950]} 100%)`,
  gradientHero: `linear-gradient(135deg, ${palette.slate[900]} 0%, ${palette.blue[950]} 50%, ${palette.slate[950]} 100%)`,
  gradientCard: `linear-gradient(135deg, ${palette.blue[50]} 0%, ${palette.cyan[50]} 100%)`,
  gradientText: `linear-gradient(135deg, ${palette.blue[400]} 0%, ${palette.cyan[400]} 100%)`,
  gradientTextAccent: `linear-gradient(135deg, ${palette.rose[400]} 0%, ${palette.rose[500]} 100%)`,
  gradientOverlay: `linear-gradient(180deg, rgba(2,6,23,0) 0%, rgba(2,6,23,0.8) 100%)`,

  // Shadows
  shadow: '0 1px 3px 0 rgba(0,0,0,0.08), 0 1px 2px 0 rgba(0,0,0,0.04)',
  shadowMd: '0 4px 6px -1px rgba(0,0,0,0.08), 0 2px 4px -2px rgba(0,0,0,0.04)',
  shadowLg: '0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -4px rgba(0,0,0,0.04)',
  shadowXl: '0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.04)',
  shadow2xl: '0 25px 50px -12px rgba(0,0,0,0.15)',
  shadowPrimary: `0 10px 30px -5px ${palette.blue[500]}40`,
  shadowAccent: `0 10px 30px -5px ${palette.rose[500]}40`,
  shadowDark: '0 20px 40px -10px rgba(0,0,0,0.3)',

  // Glass
  glass: 'rgba(255, 255, 255, 0.7)',
  glassDark: 'rgba(15, 23, 42, 0.7)',
  glassBorder: 'rgba(255, 255, 255, 0.2)',
  glassBorderDark: 'rgba(148, 163, 184, 0.15)',

  // Misc
  overlay: 'rgba(2, 6, 23, 0.6)',
  scrim: 'rgba(0, 0, 0, 0.4)',
  ring: palette.blue[500],
  ringOffset: '#ffffff',
} as const;

export type Colors = typeof colors;
export default colors;
