/** @type {import('tailwindcss').Config} */
// Tokens from DESIGN.md §2 and §3 (VibeTrail — warm cream + pastel blocks)
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { primary: '#1C1B17', accent: '#2F5EB8' },
        surface: { page: '#F5EFE1', card: '#FFFDF8', sand: '#ECE4D0' },
        ink: { primary: '#1C1B17', muted: '#6F6A5C' },
        // Pastel block fills (cards, deliverables, progress)
        pastel: { sky: '#B9D3F5', pink: '#F2AAD4', butter: '#F3DC7E', lilac: '#D6CCF5' },
        // Deeper partners for pills, rings and text on pastel
        deep: { sky: '#2F5EB8', pink: '#B4407F', butter: '#8A6A0E', lilac: '#6A4FC0' },
        type: { feature: '#2F5EB8', bug: '#C2417F' },
        due: { safe: '#4F8A3C', warning: '#F59E0B', overdue: '#E0433A', neutral: '#A8A291' },
        feature: '#B9D3F5',
        bug: '#F2AAD4',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
