/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eefcf8',
          100: '#d8f9ee',
          500: '#12b981',
          600: '#0f9f74',
          700: '#0e805d',
        },
        accent: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
        },
        warning: {
          50: '#fff7ed',
          500: '#f59e0b',
        },
        danger: {
          50: '#fef2f2',
          500: '#ef4444',
        },
      },
      boxShadow: {
        soft: '0 10px 30px rgba(15, 23, 42, 0.08)',
      },
    },
  },
  plugins: [],
};
