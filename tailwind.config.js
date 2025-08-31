
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef6ff',
          100: '#d9eaff',
          200: '#b3d4ff',
          300: '#8dbdff',
          400: '#66a7ff',
          500: '#408fff',
          600: '#1a78ff',
          700: '#005fe6',
          800: '#004bb4',
          900: '#003681',
        }
      }
    },
  },
  plugins: [],
}
