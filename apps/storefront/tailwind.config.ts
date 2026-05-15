import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#efe6d8',
          50: '#fbf8f3',
          100: '#efe6d8',
          200: '#e0d3bc',
        },
        iris: {
          DEFAULT: '#c481fc',
          50: '#f6ecff',
          100: '#ebd5ff',
          300: '#d6a6fd',
          500: '#c481fc',
          700: '#7e2fc4',
          900: '#470381',
          deep: '#470381',
        },
        obsidian: {
          DEFAULT: '#0f0f0f',
          900: '#0f0f0f',
          800: '#1a1a1a',
          700: '#2a2a2a',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      letterSpacing: {
        wordmark: '0.02em',
      },
      fontSize: {
        'fluid-hero': ['clamp(3rem, 8vw, 6.5rem)', { lineHeight: '0.95', letterSpacing: '-0.01em' }],
        'fluid-section': ['clamp(2rem, 5vw, 3.75rem)', { lineHeight: '1.05', letterSpacing: '-0.005em' }],
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        breathe: {
          '0%, 100%': { opacity: '0.7', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.03)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.7' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.8s ease-out both',
        'fade-in-up': 'fade-in-up 0.9s cubic-bezier(0.22, 0.61, 0.36, 1) both',
        breathe: 'breathe 8s ease-in-out infinite',
        'pulse-slow': 'pulse-slow 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
