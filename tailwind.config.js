/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        solar: {
          bg: '#FFFFFF',
          secondary: '#F8F9F6',
          green: {
            DEFAULT: '#245B45',
            hover: '#1D4A38',
            dark: '#173B2D',
            light: '#EBF2EE',
            border: '#D4E3DA',
          },
          yellow: {
            DEFAULT: '#E8B94B',
            hover: '#D6A539',
            light: '#FEF8EC',
            glow: 'rgba(232, 185, 75, 0.20)',
          },
          text: {
            DEFAULT: '#252A27',
            secondary: '#737A74',
            muted: '#9FA5A0',
          },
          border: {
            DEFAULT: '#E8EBE7',
            darker: '#D9DED8',
            light: '#F0F2EF',
          }
        },
        // Direct shortcuts for prompt colors
        shop: {
          primary: '#245B45',
          accent: '#E8B94B',
          bg: '#FFFFFF',
          surface: '#F8F9F6',
          text: '#252A27',
          muted: '#737A74',
          border: '#E8EBE7',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'card': '0 2px 10px rgba(37, 42, 39, 0.04)',
        'card-hover': '0 10px 25px -4px rgba(37, 42, 39, 0.08), 0 4px 10px -2px rgba(37, 42, 39, 0.03)',
        'dropdown': '0 12px 30px -4px rgba(37, 42, 39, 0.12)',
        'soft': '0 4px 20px -2px rgba(37, 42, 39, 0.05)',
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.16, 1, 0.3, 1)',
      }
    },
  },
  plugins: [],
}
