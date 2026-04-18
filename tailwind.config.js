/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'terraria-bg': '#0d0d1a',
        'terraria-surface': '#1a1a2e',
        'terraria-panel': '#16213e',
        'terraria-border': '#2a2a4a',
        'terraria-accent': '#c8a84b',
        'terraria-accent-dim': '#8a7030',
        'terraria-green': '#4a9e4a',
        'terraria-red': '#c0392b',
        'terraria-blue': '#3498db',
        'terraria-purple': '#8e44ad',
        'terraria-text': '#d4d4d4',
        'terraria-muted': '#7a7a9a',
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
