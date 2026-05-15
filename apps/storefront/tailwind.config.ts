import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f6f5f2',
          100: '#e8e4dc',
          200: '#cfc8b9',
          300: '#a89e85',
          400: '#7c7256',
          500: '#5a5340',
          600: '#3f3a2d',
          700: '#2a2620',
          800: '#1a1814',
          900: '#0d0c0a',
        },
        gold: {
          400: '#c9a96a',
          500: '#b18b3f',
          600: '#8e6c2a',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
