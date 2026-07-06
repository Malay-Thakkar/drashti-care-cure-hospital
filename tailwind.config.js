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
          50:  '#fdf0f6',
          100: '#fbd5e8',
          200: '#f7aad1',
          300: '#f27db8',
          400: '#ec4f9e',
          500: '#e61b72',
          600: '#c9155f',
          700: '#a5104c',
          800: '#830d3c',
          900: '#620a2d',
          950: '#40061d',
        },
        navy: {
          50:  '#eef2fb',
          100: '#d5dff4',
          200: '#adc0e9',
          300: '#7f9ddb',
          400: '#5179cc',
          500: '#2d59bc',
          600: '#1e3a6e',
          700: '#172d56',
          800: '#10203e',
          900: '#091427',
          950: '#050c18',
        },
        secondary: '#1e3a6e',
        accent:    '#e61b72',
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
        'glow-pink':    '0 0 24px rgba(230,27,114,0.30)',
        'glow-pink-sm': '0 0 12px rgba(230,27,114,0.18)',
        'glow-navy':    '0 0 24px rgba(30,58,110,0.25)',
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
        'hero-pattern':    'linear-gradient(135deg, #40061d 0%, #a5104c 40%, #e61b72 70%, #1e3a6e 100%)',
        'brand-mesh':      'radial-gradient(at 40% 20%, #a5104c 0px, transparent 50%), radial-gradient(at 80% 0%, #e61b72 0px, transparent 50%), radial-gradient(at 0% 50%, #1e3a6e 0px, transparent 50%)',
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
