/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream: {
          50:  '#FFFDF9',
          100: '#FFF8EE',
          200: '#FAEBD7',
          300: '#F0D9B5',
        },
        gold: {
          300: '#E8CC6E',
          400: '#D4AF37',
          500: '#B8960E',
          600: '#9A7C0A',
        },
        sage: {
          100: '#EBF1E3',
          300: '#B5CE96',
          500: '#729457',
          700: '#4A6638',
        },
        rose: {
          100: '#FCE4EC',
          300: '#F4ABBC',
          500: '#D96B85',
          700: '#9A3A52',
        },
        choc: {
          100: '#EBD9CC',
          300: '#C49A7A',
          500: '#7A4A2A',
          700: '#4A2C14',
          900: '#2A1A0A',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:  ['"Inter"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-12px)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'ping-ring': {
          '0%':   { transform: 'scale(1)',   opacity: '0.7' },
          '100%': { transform: 'scale(2.6)', opacity: '0'   },
        },
      },
      animation: {
        'fade-up':   'fade-up 0.7s cubic-bezier(0.22,1,0.36,1) forwards',
        float:       'float 7s ease-in-out infinite',
        'spin-slow': 'spin-slow 28s linear infinite',
        marquee:     'marquee 40s linear infinite',
        'ping-ring': 'ping-ring 2.4s ease-out infinite',
      },
    },
  },
  plugins: [],
};
