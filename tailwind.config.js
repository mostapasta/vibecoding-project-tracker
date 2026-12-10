/** @type {import('tailwindcss').Config} */
// Tokens from DESIGN.md §2 and §3 (VibeTrail, glass + gradient)
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { primary: '#6366F1', accent: '#A855F7' },
        surface: { card: '#FFFFFF', from: '#EEF2FF', via: '#FAE8FF', to: '#E0F2FE' },
        ink: { primary: '#0F172A', muted: '#64748B' },
        type: { feature: '#10B981', bug: '#F43F5E' },
        due: { safe: '#22C55E', warning: '#F59E0B', overdue: '#EF4444', neutral: '#94A3B8' },
        // short aliases kept from the starter
        feature: '#10B981',
        bug: '#F43F5E',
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
