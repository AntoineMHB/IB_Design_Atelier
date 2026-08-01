import tailwindcssAnimate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FBF8F4',
          100: '#F5EFE7',
          200: '#EBE0D0',
          300: '#DCCBB2',
          400: '#C7B08E',
          500: '#B0966F',
          600: '#8F774F',
          700: '#6F5C3D',
          800: '#4F432B',
          900: '#2E2819',
        },
        clay: {
          50: '#F7F3EF',
          100: '#EDE3D8',
          200: '#D9C4AE',
          300: '#C0A07A',
          400: '#A07D52',
          500: '#7E5E38',
          600: '#5F472A',
          700: '#473620',
          800: '#322618',
          900: '#1F1710',
        },
        ink: {
          50: '#F6F5F3',
          100: '#E7E5E0',
          200: '#CFCBC2',
          300: '#A8A296',
          400: '#7C7668',
          500: '#5A554A',
          600: '#3F3B33',
          700: '#2A2722',
          800: '#1A1814',
          900: '#0F0D0B',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.96)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        slideInRight: {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fadeIn 0.6s ease-out both',
        'scale-in': 'scaleIn 0.3s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slide-in-right': 'slideInRight 0.35s cubic-bezier(0.22, 1, 0.36, 1) both',
        'marquee': 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [tailwindcssAnimate],
};
