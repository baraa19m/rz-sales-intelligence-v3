/** @type {import('tailwindcss').Config} */
const v = (name) => `var(--${name})`

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: v('bg'),
        surface: { DEFAULT: v('surface'), 2: v('surface-2') },
        line: { DEFAULT: v('border'), strong: v('border-strong') },
        fg: { DEFAULT: v('text'), secondary: v('text-secondary'), muted: v('text-muted'), red: v('text-red') },
        focus: v('focus'),
        link: v('link'),
        primary: { DEFAULT: v('primary'), hover: v('primary-hover'), fg: v('on-primary') },
        brand: {
          navy: v('brand-navy'),
          'navy-dark': v('brand-navy-dark'),
          red: v('brand-red'),
          tint: v('brand-red-tint'),
        },
        'danger-fill': v('danger-fill'),
        sidebar: { text: v('sidebar-text'), hover: v('sidebar-hover') },
        scrim: v('scrim'),
        success: { fg: v('success-fg'), bg: v('success-bg') },
        warning: { fg: v('warning-fg'), bg: v('warning-bg') },
        danger: { fg: v('danger-fg'), bg: v('danger-bg') },
        info: { fg: v('info-fg'), bg: v('info-bg') },
        neutral: { fg: v('neutral-fg'), bg: v('neutral-bg') },
      },
      fontFamily: { sans: [v('font-sans')] },
      fontSize: {
        'page-title': ['2rem', { lineHeight: '2.5rem', fontWeight: '700' }],
        'page-title-sm': ['1.5rem', { lineHeight: '2rem', fontWeight: '700' }],
        section: ['1.125rem', { lineHeight: '1.625rem', fontWeight: '700' }],
        'card-title': ['1rem', { lineHeight: '1.5rem', fontWeight: '700' }],
        body: [v('fs-body'), { lineHeight: v('lh-body') }],
        label: ['0.75rem', { lineHeight: '1rem', fontWeight: '700' }],
        caption: ['0.75rem', { lineHeight: '1.125rem' }],
        kpi: ['1.75rem', { lineHeight: '2.25rem', fontWeight: '700' }],
      },
      borderRadius: { control: '6px', card: '8px', modal: '12px', badge: '4px' },
      boxShadow: { dropdown: v('shadow-dropdown'), modal: v('shadow-modal') },
      spacing: { sidebar: '16rem', 'sidebar-collapsed': '4.5rem', topbar: '4rem' },
      maxWidth: { content: '1440px', modal: '560px', drawer: '480px' },
      transitionDuration: { fast: '120ms', base: '160ms', slow: '240ms' },
    },
  },
  plugins: [],
}
