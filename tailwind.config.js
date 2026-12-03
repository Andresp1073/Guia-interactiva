/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#071A38',
        navy: '#0D2A55',
        royal: '#1D4ED8',
        tech: '#06B6D4',
        aqua: '#67E8F9',
        smoke: '#F5F8FD',
        amber: '#F59E0B',
        emerald: '#10B981',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 45px -24px rgba(7, 26, 56, 0.35)',
        lift: '0 30px 70px -30px rgba(7, 26, 56, 0.45)',
        glow: '0 0 0 1px rgba(6, 182, 212, 0.25), 0 20px 50px -25px rgba(6, 182, 212, 0.55)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.8' },
        },
      },
      animation: {
        float: 'float 9s ease-in-out infinite',
        pulseSoft: 'pulseSoft 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
