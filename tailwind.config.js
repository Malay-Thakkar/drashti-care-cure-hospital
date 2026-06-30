/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#f0fdf9',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
          950: '#042f2e',
        },
        secondary: '#0ea5e9',
        accent:    '#7c3aed',
        success:   '#22c55e',
        warning:   '#f59e0b',
        error:     '#ef4444',
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft':       '0 2px 12px rgba(0,0,0,0.06)',
        'soft-md':    '0 4px 20px rgba(0,0,0,0.08)',
        'soft-lg':    '0 8px 32px rgba(0,0,0,0.10)',
        'soft-xl':    '0 16px 48px rgba(0,0,0,0.12)',
        'glow-teal':  '0 0 24px rgba(15,118,110,0.25)',
        'glow-teal-sm': '0 0 12px rgba(15,118,110,0.15)',
        'inner-soft': 'inset 0 2px 4px rgba(0,0,0,0.04)',
      },
      borderRadius: {
        '2xl':  '1rem',
        '3xl':  '1.5rem',
        '4xl':  '2rem',
        '5xl':  '2.5rem',
      },
      spacing: {
        'section':    '5rem',
        'section-sm': '2.5rem',
        '18': '4.5rem',
        '22': '5.5rem',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern':    'linear-gradient(135deg, #042f2e 0%, #0f766e 40%, #0d9488 70%, #134e4a 100%)',
        'teal-mesh':       'radial-gradient(at 40% 20%, #0f766e 0px, transparent 50%), radial-gradient(at 80% 0%, #14b8a6 0px, transparent 50%), radial-gradient(at 0% 50%, #042f2e 0px, transparent 50%)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'fade-in':    'fadeIn 0.4s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideDown: {
          '0%':   { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
