/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Semantic color tokens. Values resolve to OKLCH custom properties
      // defined in src/index.css and swapped per [data-theme]. The canvas
      // stays near-achromatic so the user's own colors are the protagonists.
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        'surface-2': 'var(--surface-2)',
        ink: 'var(--ink)',
        'ink-soft': 'var(--ink-soft)',
        'ink-faint': 'var(--ink-faint)',
        line: 'var(--border)',
        'line-strong': 'var(--border-strong)',
        accent: 'var(--accent)',
        'accent-ink': 'var(--accent-ink)',
        'accent-wash': 'var(--accent-wash)',
        'on-accent': 'var(--on-accent)',
        success: 'var(--success)',
        error: 'var(--error)',
        warning: 'var(--warning)',
        info: 'var(--info)',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        // Fixed rem scale (product UI: predictable, not fluid). ratio ~1.2.
        '2xs': ['0.6875rem', { lineHeight: '1rem' }],
        xs: ['0.75rem', { lineHeight: '1.1rem' }],
        sm: ['0.8125rem', { lineHeight: '1.25rem' }],
        base: ['0.9375rem', { lineHeight: '1.5rem' }],
        md: ['1rem', { lineHeight: '1.6rem' }],
        lg: ['1.1875rem', { lineHeight: '1.6rem' }],
        xl: ['1.4375rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.75rem', { lineHeight: '2rem' }],
        '3xl': ['2.1875rem', { lineHeight: '2.4rem' }],
      },
      borderRadius: {
        // Controls top out at ~12px; nothing over-rounded.
        sm: '5px',
        DEFAULT: '7px',
        md: '9px',
        lg: '12px',
      },
      boxShadow: {
        // Functional only, blur <= 8px. Used on things that truly float.
        pop: '0 6px 20px -6px rgb(20 24 14 / 0.18), 0 2px 6px -2px rgb(20 24 14 / 0.10)',
      },
      transitionTimingFunction: {
        'out-quart': 'cubic-bezier(0.25, 1, 0.5, 1)',
      },
      zIndex: {
        nav: '20',
        drawer: '40',
        backdrop: '90',
        palette: '100',
      },
      keyframes: {
        'pop-in': {
          '0%': { opacity: '0', transform: 'translateY(-4px) scale(0.99)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'pop-in': 'pop-in 0.16s cubic-bezier(0.25, 1, 0.5, 1)',
        'fade-in': 'fade-in 0.14s ease-out',
      },
    },
  },
  plugins: [],
}
