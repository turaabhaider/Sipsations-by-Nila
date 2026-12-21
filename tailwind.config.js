/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        emeraldDeep: '#103D2E',
        forestRich: '#174A37',
        champagne: '#FAF5EA',
        ivory: '#FFFDF7',
        citrus: '#F5C84C',
        berry: '#E8759A',
        charcoal: '#252B28',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Manrope', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
    },
  },
  plugins: [],
}