/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cover: '#16362A',
        coverdark: '#0F2620',
        paper: '#EFE7D2',
        paperdark: '#E4D9BC',
        ink: '#22304A',
        stamp: '#A13D3D',
        gold: '#B8902E',
        charcoal: '#2A2620',
      },
      fontFamily: {
        display: ['"Zilla Slab"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        ledger:
          'repeating-linear-gradient(to bottom, transparent, transparent 43px, rgba(34,48,74,0.14) 44px)',
      },
    },
  },
  plugins: [],
}
