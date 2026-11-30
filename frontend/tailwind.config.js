/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          DEFAULT: '#153B32', // Deep Emerald (Main brand dark)
          950: '#0B1E19',
          900: '#102E27',
          800: '#153B32',
          700: '#1E5044',
          600: '#2A6B5C',
          500: '#3A8875',
          100: '#DDECE8',
          50: '#F2F7F5',
        },
        ivory: {
          DEFAULT: '#F5F0E7', // Warm Ivory (Main brand light)
          light: '#FAF7F2',
          surface: '#FDFBF7',
          dark: '#EBE3D5',
        },
        gold: {
          DEFAULT: '#D9C7A2', // Champagne Gold
          secondary: '#E8D6AA', // Secondary Gold
          light: '#F3E5C8',
          dark: '#B59F77',
          shimmer: '#FFF6E0',
          muted: '#8A7A58',
        },
        burgundy: {
          DEFAULT: '#5A2332', // Royal Burgundy (Bridal)
          dark: '#3D1521',
          light: '#7A3245',
          50: '#FBF2F4',
        },
        brown: {
          DEFAULT: '#3B2923', // Dark Brown (Body text on ivory)
          dark: '#241915',
          light: '#574037',
          muted: '#766158',
        },
        sand: {
          DEFAULT: '#E8DED0', // Soft Sand
          light: '#F3EDE4',
          dark: '#D9CCBB',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        widest: '.2em',
        luxury: '.25em',
        editorial: '.35em',
      },
      boxShadow: {
        'gold-subtle': '0 0 20px rgba(217, 199, 162, 0.15)',
        'gold-glow': '0 0 35px rgba(217, 199, 162, 0.3)',
        'box-shadow': '0 25px 50px -12px rgba(11, 30, 25, 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.05)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
