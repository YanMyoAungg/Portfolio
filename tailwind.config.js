/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FEF9EC',
        'cream-dark': '#F5EDD6',
        coral: '#E85D4A',
        'coral-light': '#F08070',
        'retro-blue': '#7EC8E3',
        'retro-blue-light': '#A8DDF0',
        'retro-yellow': '#F9E79F',
        'retro-yellow-light': '#FCF0C2',
        'retro-pink': '#F8B4C8',
        'retro-pink-light': '#FCD4DF',
        ink: '#1A1A1A',
        'ink-light': '#444444',
      },
      fontFamily: {
        display: ['Bungee', 'cursive'],
        body: ['DM Sans', 'sans-serif'],
      },
      boxShadow: {
        'brutal': '4px 4px 0px #1A1A1A',
        'brutal-sm': '2px 2px 0px #1A1A1A',
        'brutal-lg': '6px 6px 0px #1A1A1A',
        'brutal-xl': '8px 8px 0px #1A1A1A',
      },
      borderWidth: {
        '3': '3px',
      },
    },
  },
  plugins: [],
}
