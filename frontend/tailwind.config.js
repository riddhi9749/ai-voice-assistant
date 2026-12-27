/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2rem' },
      screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1200px' },
    },
    extend: {
      fontFamily: {
        sans: [
          '"Anek Latin Variable"',
          '"Anek Devanagari Variable"',
          '"Anek Bangla Variable"',
          'system-ui',
          'sans-serif',
        ],
      },
      fontSize: {
        display: ['clamp(2.75rem, 1.7rem + 4.4vw, 5rem)', { lineHeight: '1', letterSpacing: '-0.03em' }],
        title: ['clamp(2rem, 1.5rem + 2vw, 3.125rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        glass: '0 1px 0 0 rgb(255 255 255 / 0.6) inset, 0 20px 50px -20px rgb(30 64 175 / 0.25)',
        'glass-dark': '0 1px 0 0 rgb(255 255 255 / 0.06) inset, 0 24px 60px -24px rgb(0 0 0 / 0.8)',
        lift: '0 24px 48px -24px rgb(30 64 175 / 0.35)',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(var(--tilt, 0deg))' },
          '50%': { transform: 'translate3d(0, -18px, 0) rotate(calc(var(--tilt, 0deg) + 6deg))' },
        },
        wave: {
          '0%, 100%': { transform: 'scaleY(0.35)' },
          '50%': { transform: 'scaleY(1)' },
        },
        ring: {
          '0%': { transform: 'scale(1)', opacity: '0.55' },
          '100%': { transform: 'scale(1.9)', opacity: '0' },
        },
      },
      animation: {
        drift: 'drift 9s ease-in-out infinite',
        wave: 'wave 1.1s ease-in-out infinite',
        ring: 'ring 1.6s ease-out infinite',
      },
    },
  },
  plugins: [],
};
