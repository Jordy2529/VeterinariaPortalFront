/** ============================================================
 *  Veniva Vet — tailwind.config (design system del handoff).
 *  Consume los tokens de src/styles/tokens.css (canales RGB).
 *  Multi-tenant: [data-tenant] cambia --brand-* y todas las
 *  utilidades `brand-*` se re-tematizan sin recompilar.
 *  ============================================================ */

/** color desde una variable CSS con soporte de opacidad */
const v = (name) => `rgb(var(${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: v('--brand-50'), 100: v('--brand-100'), 200: v('--brand-200'),
          300: v('--brand-300'), 400: v('--brand-400'), 500: v('--brand-500'),
          600: v('--brand-600'), 700: v('--brand-700'), 800: v('--brand-800'),
          900: v('--brand-900'), DEFAULT: v('--brand-500'),
        },
        accent: {
          50: v('--accent-50'), 100: v('--accent-100'), 400: v('--accent-400'),
          500: v('--accent-500'), 600: v('--accent-600'), DEFAULT: v('--accent-500'),
        },
        neutral: {
          50: v('--neutral-50'), 100: v('--neutral-100'), 200: v('--neutral-200'),
          300: v('--neutral-300'), 400: v('--neutral-400'), 500: v('--neutral-500'),
          600: v('--neutral-600'), 700: v('--neutral-700'), 800: v('--neutral-800'),
          900: v('--neutral-900'),
        },
        canvas: v('--bg'),
        surface: { DEFAULT: v('--surface'), alt: v('--surface-2'), sunken: v('--sunken') },
        border: { DEFAULT: v('--border'), strong: v('--border-strong') },
        content: { DEFAULT: v('--text'), muted: v('--text-2'), subtle: v('--muted'), disabled: v('--disabled') },
        chrome: { DEFAULT: v('--chrome'), 2: v('--chrome-2') },
        success: { DEFAULT: v('--success'), bg: v('--success-bg'), fg: v('--success-fg'), border: v('--success-border') },
        warning: { DEFAULT: v('--warning'), bg: v('--warning-bg'), fg: v('--warning-fg'), border: v('--warning-border') },
        error: { DEFAULT: v('--error'), bg: v('--error-bg'), fg: v('--error-fg'), border: v('--error-border') },
        info: { DEFAULT: v('--info'), bg: v('--info-bg'), fg: v('--info-fg'), border: v('--info-border') },
      },
      fontFamily: { sans: ['Montserrat', 'system-ui', 'sans-serif'] },
      fontSize: {
        display: ['3.25rem', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '700' }],
        h1: ['2.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        h2: ['1.875rem', { lineHeight: '1.15', letterSpacing: '-0.015em', fontWeight: '700' }],
        h3: ['1.125rem', { lineHeight: '1.4', fontWeight: '600' }],
        base: ['0.9375rem', { lineHeight: '1.5' }],
        data: ['0.8125rem', { lineHeight: '1.4', fontWeight: '500' }],
        xs: ['0.6875rem', { lineHeight: '1.3', letterSpacing: '0.08em' }],
      },
      spacing: {
        1: '4px', 2: '8px', 3: '12px', 4: '16px', 5: '20px', 6: '24px',
        8: '32px', 10: '40px', 12: '48px', 16: '64px', 20: '80px', 24: '96px',
      },
      borderRadius: { xs: '2px', sm: '4px', md: '8px', lg: '12px', xl: '16px', '2xl': '24px', pill: '9999px' },
      boxShadow: {
        1: '0 1px 2px rgb(27 35 32 / .05), 0 1px 3px rgb(27 35 32 / .08)',
        2: '0 2px 4px rgb(27 35 32 / .05), 0 4px 8px rgb(27 35 32 / .08)',
        3: '0 4px 8px rgb(27 35 32 / .06), 0 12px 20px rgb(27 35 32 / .10)',
        4: '0 12px 24px rgb(27 35 32 / .10), 0 24px 40px rgb(27 35 32 / .12)',
        focus: '0 0 0 3px rgb(var(--brand-500) / .30)',
      },
      transitionTimingFunction: {
        standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
};
