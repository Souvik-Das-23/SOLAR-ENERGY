/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          forest: '#153D32',
          ivory: '#F7F6F0',
          gold: '#E9B949',
          charcoal: '#202722',
        },
        forest: {
          950: '#06100B',
          900: '#0B1B14',
          850: '#0F241B',
          800: '#142F23',
          brand: '#153D32',
          700: '#1C3E30',
          600: '#265341',
          500: '#347259',
        },
        ivory: {
          50: '#FAF8F5',
          100: '#F7F6F0',
          200: '#ECE5D8',
          300: '#DFD5C2',
          DEFAULT: '#F7F6F0',
          scrolled: 'rgba(247, 246, 240, 0.95)',
        },
        gold: {
          300: '#FCD34D',
          400: '#FBBF24',
          solar: '#E9B949',
          500: '#E9B949',
          600: '#D97706',
          glow: 'rgba(233, 185, 73, 0.20)',
        },
        charcoal: {
          DEFAULT: '#202722',
          deep: '#151A16',
          surface: '#242C26',
          border: 'rgba(255, 255, 255, 0.08)'
        },
        solar: {
          dark: '#0A0B0D',
          charcoal: '#121417',
          surface: '#1A1D23',
          muted: '#8E94A0',
          border: 'rgba(255, 255, 255, 0.08)',
          amber: {
            DEFAULT: '#E9B949',
            hover: '#D97706',
            light: '#FEF3C7',
            glow: 'rgba(233, 185, 73, 0.15)'
          },
          warmWhite: '#F8F9FA',
          cream: '#F7F6F0',
          sand: '#ECE5D8'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        display: ['Playfair Display', 'Cinzel', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        widest: '.2em',
        ultra: '.28em'
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'luxury-out': 'cubic-bezier(0.22, 1, 0.36, 1)',
      }
    },
  },
  plugins: [],
}
