/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        rounded: ['Nunito', 'ui-rounded', 'system-ui', 'sans-serif'],
      },
      colors: {
        butter: '#fff9ed',
        ink: '#29324b',
        coral: '#ff806b',
        sunny: '#ffd35c',
        mint: '#85d8b5',
        sky: '#83c9f4',
        lilac: '#b7a3f5',
      },
      boxShadow: {
        playful: '0 5px 0 rgba(41, 50, 75, 0.12)',
      },
    },
  },
  plugins: [],
}
