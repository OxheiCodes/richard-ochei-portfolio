/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'Inter', 'sans-serif'],
      },
      colors: {
        bg: '#050505',
        surface: '#0d0d0d',
        'border-subtle': '#2a2a2a',
        primary: '#f5f5f5',
        secondary: '#9ca3af',
      },
      letterSpacing: {
        widest2: '0.25em',
        widest3: '0.35em',
      },
      animation: {
        'fade-in': 'fadeIn 1.2s ease forwards',
        'fade-in-slow': 'fadeIn 2s ease forwards',
        'fade-up': 'fadeUp 1s ease forwards',
        'fade-up-delay': 'fadeUp 1s ease 0.4s forwards',
        'fade-up-delay2': 'fadeUp 1s ease 0.7s forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
