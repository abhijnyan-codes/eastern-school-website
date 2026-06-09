/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Blue for your Academics section
        primary: '#2563EB',
        // Charcoal and Gold for your Hero section
        'school-slate': '#1a1c20',
        'school-gold': '#D5C4A1',
      },
      fontFamily: {
        // Unified font stack
        sans: ['"Inter"', 'sans-serif'],
        display: ['"Manrope"', '"Sora"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}