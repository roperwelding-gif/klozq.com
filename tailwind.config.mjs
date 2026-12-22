// Design tokens for Tailwind. The same values live as CSS custom properties
// in src/styles/global.css; the tone-aware colors (canvas, surface, line, fg,
// body, muted, link, accent) follow the nearest .tone-light, .tone-muted or
// .tone-dark ancestor, so one component works on dark and light sections.
const sans = [
  'ui-sans-serif',
  'system-ui',
  '-apple-system',
  '"Segoe UI"',
  'Roboto',
  '"Helvetica Neue"',
  'Arial',
  '"Noto Sans"',
  'sans-serif',
];

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,mjs,ts,md,mdx}'],
  // Component classes chosen by props. Components spell them out literally,
  // and this list keeps them even if a page builds one dynamically.
  safelist: [
    'tone-light',
    'tone-muted',
    'tone-dark',
    'btn-primary',
    'btn-secondary',
    'btn-ghost',
    'btn-sm',
    'badge-accent',
    'badge-success',
    'badge-warning',
    'badge-mono',
    'badge-dot',
    'callout-note',
    'callout-warning',
    'callout-success',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0B1020',
          900: '#121A31',
          850: '#172040',
          800: '#1D2747',
          700: '#2A3457',
          600: '#3B4568',
          500: '#6A7499',
          400: '#9AA2BE',
          300: '#C4C9DC',
          200: '#E3E6F0',
          100: '#F2F3FA',
        },
        violet: {
          50: '#F3F1FF',
          100: '#E6E2FF',
          200: '#CFC8FF',
          300: '#ADA3FF',
          400: '#9D92FF',
          500: '#7C6CFF',
          600: '#5B4AE8',
          700: '#4F3FD6',
          800: '#3F31B0',
          900: '#2E2480',
        },
        paper: '#F6F6FB',
        mist: '#ECEDF4',
        canvas: 'var(--bg)',
        surface: 'var(--surface)',
        'surface-2': 'var(--surface-2)',
        line: 'var(--border)',
        'line-strong': 'var(--border-strong)',
        fg: 'var(--text)',
        body: 'var(--text-body)',
        muted: 'var(--text-muted)',
        link: 'var(--link)',
        accent: 'var(--accent-text)',
      },
      fontFamily: {
        sans,
        display: ['"Space Grotesk"', ...sans],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      maxWidth: {
        wrap: '75rem',
        prose: '42rem',
      },
      borderRadius: {
        card: '1rem',
      },
    },
  },
  plugins: [],
};
