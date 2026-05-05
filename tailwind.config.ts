import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        bg:          'oklch(0.972 0.012 82)',
        'bg-soft':   'oklch(0.945 0.018 78)',
        'bg-warm':   'oklch(0.91  0.028 72)',
        ink:         'oklch(0.22  0.015 60)',
        'ink-soft':  'oklch(0.42  0.018 60)',
        'ink-mute':  'oklch(0.58  0.015 60)',
        line:        'oklch(0.85  0.02  72)',
        'line-soft': 'oklch(0.90  0.015 72)',
        accent:      'oklch(0.58  0.12  45)',
        'accent-deep':'oklch(0.48 0.11  42)',
        sage:        'oklch(0.52  0.045 140)',
        cream:       'oklch(0.985 0.012 85)',
        stone:       'oklch(0.32  0.018 60)',
        'status-open':   '#6bcf8e',
        'status-closed': '#d97757',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:    ['Manrope', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(.2,.7,.2,1)',
      },
      maxWidth: {
        page: '1440px',
      },
      letterSpacing: {
        eyebrow: '0.22em',
      },
    },
  },
  plugins: [],
} satisfies Config;
