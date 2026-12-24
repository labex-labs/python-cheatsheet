import defaultTheme from 'tailwindcss/defaultTheme'
import typography from '@tailwindcss/typography'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,ts}'],
  darkMode: 'class',
  theme: {
    fontSize: {
      xs: ['0.75rem', { lineHeight: '1rem' }],
      sm: ['0.875rem', { lineHeight: '1.5rem' }],
      base: ['1rem', { lineHeight: '2rem' }],
      lg: ['1.125rem', { lineHeight: '1.75rem' }],
      xl: ['1.25rem', { lineHeight: '2rem' }],
      '2xl': ['1.5rem', { lineHeight: '2.5rem' }],
      '3xl': ['2rem', { lineHeight: '2.5rem' }],
      '4xl': ['2.5rem', { lineHeight: '3rem' }],
      '5xl': ['3rem', { lineHeight: '3.5rem' }],
      '6xl': ['3.75rem', { lineHeight: '1' }],
      '7xl': ['4.5rem', { lineHeight: '1' }],
      '8xl': ['6rem', { lineHeight: '1' }],
      '9xl': ['8rem', { lineHeight: '1' }],
    },
    extend: {
      fontFamily: {
        sans: ['DM Sans', ...defaultTheme.fontFamily.sans],
        display: ['DM Sans', ...defaultTheme.fontFamily.sans],
      },
      maxWidth: {
        '8xl': '88rem',
      },
      colors: {
        paper: 'var(--paper)',
        surface: 'var(--surface)',
        ink: 'var(--ink)',
        body: 'var(--body)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        soft: 'var(--soft)',
        accent: 'var(--accent)',
        primary: {
          50: '#f0f6eb', 100: '#e2f0da', 200: '#c4debb', 300: '#a4cd9b', 400: '#94c68c',
          500: '#527954', 600: '#416245', 700: '#314f36', 800: '#283f2c', 900: '#1e3523', 950: '#17281b',
        },
        slate: {
          50: '#f8f9f5', 100: '#efefe8', 200: '#dcded3', 300: '#c5cbbb', 400: '#a6afa0',
          500: '#687164', 600: '#535d50', 700: '#414a3f', 800: '#2d352d', 900: '#20251f', 950: '#141914',
        },
      },
    },
  },
  plugins: [typography],
}
