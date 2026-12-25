import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        brand: {
          primary: '#E86526',
          secondary: '#D45214',
          accent: '#E86526',
          bg: '#FFFFFF',
          'bg-subtle': '#FFF7F2',
          'bg-warm': '#FAFAF5',
          ink: '#1A1A1A',
          slate: '#555555',
          muted: '#888888',
          border: '#E8E0DA',
          apricot: '#E86526',
          peach: '#FFEAD6',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Segoe UI', 'Arial', 'sans-serif'],
        display: ['var(--font-sans)', 'Segoe UI', 'Arial', 'sans-serif'],
        heading: ['var(--font-sans)', 'Segoe UI', 'Arial', 'sans-serif'],
        body: ['var(--font-sans)', 'Segoe UI', 'Arial', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        xs: ['0.8125rem', { lineHeight: '1.4' }],
        sm: ['0.9375rem', { lineHeight: '1.5' }],
      },
      // Flat surfaces: borders separate content, shadows only lift overlays.
      boxShadow: {
        solid: 'none',
        card: 'none',
        panel: 'none',
        '2xs': 'none',
        xs: 'none',
        sm: 'none',
        DEFAULT: 'none',
        md: '0 1px 2px 0 rgba(26, 26, 26, 0.06)',
        lg: '0 2px 6px 0 rgba(26, 26, 26, 0.08)',
        xl: '0 8px 24px -8px rgba(26, 26, 26, 0.16)',
        '2xl': '0 16px 40px -16px rgba(26, 26, 26, 0.24)',
        'card-hover': '0 8px 24px -8px rgba(26, 26, 26, 0.16)',
      },
      maxWidth: {
        '7xl': '85rem',
      },
      spacing: {
        'section-sm': '3rem',
        'section-md': '5rem',
        'section-lg': '6rem',
        'section-xl': '8rem',
      },
      // Near-square corners everywhere; rounded-full stays for dots and toggles.
      borderRadius: {
        xs: '1px',
        sm: '2px',
        DEFAULT: '2px',
        md: '2px',
        lg: '2px',
        xl: '2px',
        '2xl': '3px',
        '3xl': '3px',
        industrial: '2px',
        card: '3px',
        'card-lg': '3px',
        'card-xl': '3px',
      },
    },
  },
  plugins: [],
};

export default config;
