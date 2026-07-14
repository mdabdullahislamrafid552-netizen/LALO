/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#050607',
        surface: {
          DEFAULT: '#0C0E10',
          charcoal: '#15181B',
        },
        brand: {
          red: '#E31B23',
          brightRed: '#FF262D',
        },
        text: {
          DEFAULT: '#F7F7F5',
          muted: '#9CA3AA',
        },
        border: {
          light: 'rgba(255,255,255,0.12)',
          red: 'rgba(227,27,35,0.40)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Oswald', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
