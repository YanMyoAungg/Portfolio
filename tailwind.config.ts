import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FEF9EC',
        'cream-dark': '#F5EDD6',
        coral: '#E85D4A',
        'coral-light': '#F08070',
        'coral-dark': '#C2412F',
        coralDeep: '#C2412F',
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
        display: ['var(--font-bungee)', 'cursive'],
        body: ['var(--font-dm-sans)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      boxShadow: {
        brutal: '4px 4px 0px #1A1A1A',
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
};

export default config;
