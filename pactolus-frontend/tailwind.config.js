/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      colors: {
        navy: {
          50: '#f2f5f9',
          100: '#e3e9f1',
          200: '#c5d1e0',
          500: '#3a5a80',
          600: '#24476e',
          700: '#1a3a5f',
          800: '#132d4b',
          900: '#0c2038',
        },
        positive: {
          50: '#eef6f1',
          700: '#1f6f43',
        },
        caution: {
          50: '#fbf5e9',
          700: '#8a5a00',
        },
        negative: {
          50: '#fbeeee',
          700: '#9b1c1c',
        },
      },
    },
  },
  plugins: [],
};
