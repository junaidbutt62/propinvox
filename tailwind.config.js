import type { Config } from 'tailwindcss';

/** Tailwind config that maps semantic tokens to the theme/colors.ts system. */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--c-primary)',
          hover: 'var(--c-primary-hover)',
          light: 'var(--c-primary-light)',
          dark: 'var(--c-primary-dark)',
          bg: 'var(--c-primary-bg)',
        },
        secondary: {
          DEFAULT: 'var(--c-secondary)',
          hover: 'var(--c-secondary-hover)',
          light: 'var(--c-secondary-light)',
          dark: 'var(--c-secondary-dark)',
        },
        accent: {
          DEFAULT: 'var(--c-accent)',
          hover: 'var(--c-accent-hover)',
          light: 'var(--c-accent-light)',
          dark: 'var(--c-accent-dark)',
          bg: 'var(--c-accent-bg)',
        },
        ink: {
          DEFAULT: 'var(--c-text)',
          light: 'var(--c-text-light)',
          muted: 'var(--c-text-muted)',
          inverse: 'var(--c-text-inverse)',
        },
        surface: {
          DEFAULT: 'var(--c-bg)',
          alt: 'var(--c-bg-alt)',
          card: 'var(--c-card-bg)',
          section: 'var(--c-section-bg)',
          dark: 'var(--c-dark-bg)',
          darkAlt: 'var(--c-dark-bg-alt)',
        },
        line: {
          DEFAULT: 'var(--c-border)',
          light: 'var(--c-border-light)',
          dark: 'var(--c-border-dark)',
        },
        success: { DEFAULT: 'var(--c-success)', bg: 'var(--c-success-bg)' },
        warning: { DEFAULT: 'var(--c-warning)', bg: 'var(--c-warning-bg)' },
        danger: { DEFAULT: 'var(--c-danger)', bg: 'var(--c-danger-bg)' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: 'var(--c-shadow)',
        md: 'var(--c-shadow-md)',
        lg: 'var(--c-shadow-lg)',
        xl: 'var(--c-shadow-xl)',
        '2xl': 'var(--c-shadow-2xl)',
        primary: 'var(--c-shadow-primary)',
        accent: 'var(--c-shadow-accent)',
      },
      backgroundImage: {
        'gradient-primary': 'var(--c-gradient-primary)',
        'gradient-accent': 'var(--c-gradient-accent)',
        'gradient-dark': 'var(--c-gradient-dark)',
        'gradient-hero': 'var(--c-gradient-hero)',
        'gradient-card': 'var(--c-gradient-card)',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      maxWidth: {
        '8xl': '88rem',
      },
    },
  },
  plugins: [],
} satisfies Config;
